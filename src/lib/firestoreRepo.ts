import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  Timestamp,
} from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from './firebase';
import {
  BookingRecord,
  BookingStatus,
  ContactInquiry,
  ExpenseItem,
  GuestRecord,
  InquiryStatus,
  SavedIdea,
  SeatingTable,
  UserProfile,
  VendorRecord,
} from '../types';
import { DEFAULT_EXPENSES_TEMPLATE } from '../data/catalog';

function formatTimestampLabel(ts: unknown): string {
  if (ts instanceof Timestamp) {
    return ts.toDate().toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }
  return '';
}

function makeSafeId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}-${Date.now().toString(36)}-${rand}`.replace(/[^a-zA-Z0-9_-]/g, '');
}

export async function ensureUserProfile(
  uid: string,
  email: string,
  displayName: string,
): Promise<UserProfile> {
  const path = `users/${uid}`;
  try {
    const ref = doc(db, 'users', uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
      return {
        uid: data.uid,
        displayName: data.displayName || displayName,
        email: data.email || email,
        partnerOne: data.partnerOne || '',
        partnerTwo: data.partnerTwo || '',
        weddingDate: data.weddingDate || '',
        venueTown: data.venueTown || 'Kangra Valley, HP',
        totalBudgetInr: Number(data.totalBudgetInr) || 800000,
        expectedGuests: Number(data.expectedGuests) || 300,
        ceremonyCount: Number(data.ceremonyCount) || 3,
      };
    }

    const defaultDate = new Date();
    defaultDate.setDate(defaultDate.getDate() + 120);
    const defaultDateStr = defaultDate.toISOString().slice(0, 10);

    const payload = {
      uid,
      displayName: (displayName || email.split('@')[0] || 'Guest Couple').slice(0, 100),
      email: email.slice(0, 160),
      partnerOne: '',
      partnerTwo: '',
      weddingDate: defaultDateStr,
      venueTown: 'Palampur, Kangra HP',
      totalBudgetInr: 800000,
      expectedGuests: 300,
      ceremonyCount: 3,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(ref, payload);
    return {
      uid,
      displayName: payload.displayName,
      email: payload.email,
      partnerOne: payload.partnerOne,
      partnerTwo: payload.partnerTwo,
      weddingDate: payload.weddingDate,
      venueTown: payload.venueTown,
      totalBudgetInr: payload.totalBudgetInr,
      expectedGuests: payload.expectedGuests,
      ceremonyCount: payload.ceremonyCount,
    };
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function updateUserProfile(
  uid: string,
  updates: Partial<
    Pick<
      UserProfile,
      | 'displayName'
      | 'partnerOne'
      | 'partnerTwo'
      | 'weddingDate'
      | 'venueTown'
      | 'totalBudgetInr'
      | 'expectedGuests'
      | 'ceremonyCount'
    >
  >,
): Promise<void> {
  const path = `users/${uid}`;
  try {
    await updateDoc(doc(db, 'users', uid), {
      ...updates,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

export async function checkIsAdmin(uid: string): Promise<boolean> {
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists();
  } catch {
    return false;
  }
}

// --- Expenses ---
export async function fetchExpenses(uid: string): Promise<ExpenseItem[]> {
  const path = `users/${uid}/expenses`;
  try {
    const q = query(collection(db, path), where('ownerId', '==', uid), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        ownerId: data.ownerId,
        title: data.title,
        category: data.category,
        plannedInr: Number(data.plannedInr) || 0,
        actualInr: Number(data.actualInr) || 0,
        status: data.status,
        dueDate: data.dueDate || '',
        notes: data.notes || '',
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveExpense(
  uid: string,
  item: Omit<ExpenseItem, 'id' | 'ownerId'>,
  existingId?: string,
): Promise<ExpenseItem> {
  const id = existingId || makeSafeId('exp');
  const path = `users/${uid}/expenses/${id}`;
  try {
    const ref = doc(db, `users/${uid}/expenses`, id);
    if (existingId) {
      await updateDoc(ref, {
        title: item.title.slice(0, 120),
        category: item.category,
        plannedInr: Math.max(0, Number(item.plannedInr) || 0),
        actualInr: Math.max(0, Number(item.actualInr) || 0),
        status: item.status,
        dueDate: (item.dueDate || '').slice(0, 32),
        notes: (item.notes || '').slice(0, 400),
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ownerId: uid,
        title: item.title.slice(0, 120),
        category: item.category,
        plannedInr: Math.max(0, Number(item.plannedInr) || 0),
        actualInr: Math.max(0, Number(item.actualInr) || 0),
        status: item.status,
        dueDate: (item.dueDate || '').slice(0, 32),
        notes: (item.notes || '').slice(0, 400),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return { ...item, id, ownerId: uid };
  } catch (err) {
    handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteExpense(uid: string, id: string): Promise<void> {
  const path = `users/${uid}/expenses/${id}`;
  try {
    await deleteDoc(doc(db, `users/${uid}/expenses`, id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

export async function seedStarterExpenses(uid: string, totalBudgetInr: number): Promise<void> {
  const path = `users/${uid}/expenses`;
  try {
    const batch = writeBatch(db);
    DEFAULT_EXPENSES_TEMPLATE.forEach((tpl, idx) => {
      const id = makeSafeId(`exp${idx}`);
      const ref = doc(db, path, id);
      batch.set(ref, {
        ownerId: uid,
        title: tpl.title,
        category: tpl.category,
        plannedInr: Math.round(totalBudgetInr * tpl.ratio),
        actualInr: 0,
        status: 'Planned',
        dueDate: '',
        notes: 'Starter plan template',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

export async function batchCreateExpenses(
  uid: string,
  items: Omit<ExpenseItem, 'id' | 'ownerId'>[],
): Promise<void> {
  const path = `users/${uid}/expenses`;
  try {
    const batch = writeBatch(db);
    items.slice(0, 12).forEach((item, idx) => {
      const ref = doc(db, path, makeSafeId(`ai${idx}`));
      batch.set(ref, {
        ownerId: uid,
        title: item.title.slice(0, 120),
        category: item.category,
        plannedInr: Math.max(0, Number(item.plannedInr) || 0),
        actualInr: Math.max(0, Number(item.actualInr) || 0),
        status: item.status,
        dueDate: (item.dueDate || '').slice(0, 32),
        notes: (item.notes || '').slice(0, 400),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    });
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.WRITE, path);
  }
}

// --- Guests ---
export async function fetchGuests(uid: string): Promise<GuestRecord[]> {
  const path = `users/${uid}/guests`;
  try {
    const q = query(collection(db, path), where('ownerId', '==', uid), limit(200));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        ownerId: data.ownerId,
        name: data.name,
        side: data.side,
        phone: data.phone || '',
        rsvp: data.rsvp,
        meal: data.meal,
        partySize: Number(data.partySize) || 1,
        tableId: data.tableId || '',
        notes: data.notes || '',
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveGuest(
  uid: string,
  guest: Omit<GuestRecord, 'id' | 'ownerId'>,
  existingId?: string,
): Promise<GuestRecord> {
  const id = existingId || makeSafeId('gst');
  const path = `users/${uid}/guests/${id}`;
  try {
    const ref = doc(db, `users/${uid}/guests`, id);
    const base = {
      name: guest.name.slice(0, 100),
      side: guest.side,
      phone: (guest.phone || '').slice(0, 20),
      rsvp: guest.rsvp,
      meal: guest.meal,
      partySize: Math.max(1, Math.min(20, Math.round(Number(guest.partySize) || 1))),
      tableId: (guest.tableId || '').slice(0, 64),
      notes: (guest.notes || '').slice(0, 300),
    };
    if (existingId) {
      await updateDoc(ref, { ...base, updatedAt: serverTimestamp() });
    } else {
      await setDoc(ref, {
        ownerId: uid,
        ...base,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return { ...base, id, ownerId: uid };
  } catch (err) {
    handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteGuest(uid: string, id: string): Promise<void> {
  const path = `users/${uid}/guests/${id}`;
  try {
    await deleteDoc(doc(db, `users/${uid}/guests`, id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

// --- Vendors ---
export async function fetchVendors(uid: string): Promise<VendorRecord[]> {
  const path = `users/${uid}/vendors`;
  try {
    const q = query(collection(db, path), where('ownerId', '==', uid), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        ownerId: data.ownerId,
        businessName: data.businessName,
        category: data.category,
        contactPerson: data.contactPerson || '',
        phone: data.phone || '',
        quotedInr: Number(data.quotedInr) || 0,
        advanceInr: Number(data.advanceInr) || 0,
        status: data.status,
        eventDate: data.eventDate || '',
        notes: data.notes || '',
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveVendor(
  uid: string,
  vendor: Omit<VendorRecord, 'id' | 'ownerId'>,
  existingId?: string,
): Promise<VendorRecord> {
  const id = existingId || makeSafeId('vnd');
  const path = `users/${uid}/vendors/${id}`;
  try {
    const ref = doc(db, `users/${uid}/vendors`, id);
    const base = {
      businessName: vendor.businessName.slice(0, 120),
      category: vendor.category,
      contactPerson: (vendor.contactPerson || '').slice(0, 100),
      phone: (vendor.phone || '').slice(0, 20),
      quotedInr: Math.max(0, Number(vendor.quotedInr) || 0),
      advanceInr: Math.max(0, Number(vendor.advanceInr) || 0),
      status: vendor.status,
      eventDate: (vendor.eventDate || '').slice(0, 32),
      notes: (vendor.notes || '').slice(0, 400),
    };
    if (existingId) {
      await updateDoc(ref, { ...base, updatedAt: serverTimestamp() });
    } else {
      await setDoc(ref, {
        ownerId: uid,
        ...base,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return { ...base, id, ownerId: uid };
  } catch (err) {
    handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteVendor(uid: string, id: string): Promise<void> {
  const path = `users/${uid}/vendors/${id}`;
  try {
    await deleteDoc(doc(db, `users/${uid}/vendors`, id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

// --- Seating Tables ---
export async function fetchTables(uid: string): Promise<SeatingTable[]> {
  const path = `users/${uid}/tables`;
  try {
    const q = query(collection(db, path), where('ownerId', '==', uid), limit(60));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        ownerId: data.ownerId,
        label: data.label,
        shape: data.shape,
        capacity: Number(data.capacity) || 8,
        x: Number(data.x) || 120,
        y: Number(data.y) || 120,
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveTable(
  uid: string,
  table: Omit<SeatingTable, 'id' | 'ownerId'>,
  existingId?: string,
): Promise<SeatingTable> {
  const id = existingId || makeSafeId('tbl');
  const path = `users/${uid}/tables/${id}`;
  try {
    const ref = doc(db, `users/${uid}/tables`, id);
    const base = {
      label: table.label.slice(0, 40),
      shape: table.shape,
      capacity: Math.max(2, Math.min(30, Math.round(Number(table.capacity) || 8))),
      x: Math.max(0, Math.min(2000, Math.round(Number(table.x) || 100))),
      y: Math.max(0, Math.min(1600, Math.round(Number(table.y) || 100))),
    };
    if (existingId) {
      await updateDoc(ref, { ...base, updatedAt: serverTimestamp() });
    } else {
      await setDoc(ref, {
        ownerId: uid,
        ...base,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return { ...base, id, ownerId: uid };
  } catch (err) {
    handleFirestoreError(err, existingId ? OperationType.UPDATE : OperationType.CREATE, path);
  }
}

export async function deleteTableAndUnseat(uid: string, tableId: string, seatedGuestIds: string[]): Promise<void> {
  const path = `users/${uid}/tables/${tableId}`;
  try {
    const batch = writeBatch(db);
    batch.delete(doc(db, `users/${uid}/tables`, tableId));
    for (const gid of seatedGuestIds) {
      batch.update(doc(db, `users/${uid}/guests`, gid), {
        tableId: '',
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

// --- Saved AI Ideas ---
export async function fetchSavedIdeas(uid: string): Promise<SavedIdea[]> {
  const path = `users/${uid}/savedIdeas`;
  try {
    const q = query(collection(db, path), where('ownerId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        ownerId: data.ownerId,
        ideaType: data.ideaType,
        title: data.title,
        summary: data.summary,
        estimatedInr: Number(data.estimatedInr) || 0,
        paletteHex: Array.isArray(data.paletteHex) ? data.paletteHex : [],
        details: data.details || '',
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function saveAiIdea(
  uid: string,
  idea: Omit<SavedIdea, 'id' | 'ownerId'>,
): Promise<SavedIdea> {
  const id = makeSafeId('idea');
  const path = `users/${uid}/savedIdeas/${id}`;
  try {
    const payload = {
      ownerId: uid,
      ideaType: idea.ideaType,
      title: idea.title.slice(0, 140),
      summary: idea.summary.slice(0, 1200),
      estimatedInr: Math.max(0, Number(idea.estimatedInr) || 0),
      paletteHex: (idea.paletteHex || []).slice(0, 8),
      details: (idea.details || '').slice(0, 2400),
      createdAt: serverTimestamp(),
    };
    await setDoc(doc(db, `users/${uid}/savedIdeas`, id), payload);
    return { ...idea, id, ownerId: uid };
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function deleteAiIdea(uid: string, id: string): Promise<void> {
  const path = `users/${uid}/savedIdeas/${id}`;
  try {
    await deleteDoc(doc(db, `users/${uid}/savedIdeas`, id));
  } catch (err) {
    handleFirestoreError(err, OperationType.DELETE, path);
  }
}

// --- Bookings ---
export async function createBooking(
  data: Omit<BookingRecord, 'id' | 'status' | 'adminNotes' | 'createdAtLabel'>,
): Promise<string> {
  const id = makeSafeId('bk');
  const path = `bookings/${id}`;
  try {
    await setDoc(doc(db, 'bookings', id), {
      referenceCode: data.referenceCode,
      userId: data.userId || '',
      customerName: data.customerName.slice(0, 100),
      phone: data.phone.slice(0, 15),
      email: (data.email || '').slice(0, 160),
      eventType: data.eventType,
      eventDate: data.eventDate.slice(0, 32),
      venue: data.venue.slice(0, 200),
      guestCount: Math.max(20, Math.min(5000, Math.round(Number(data.guestCount) || 20))),
      packageId: data.packageId.slice(0, 64),
      packageName: data.packageName.slice(0, 100),
      addOnIds: data.addOnIds.slice(0, 12),
      estimatedInr: Math.max(0, Number(data.estimatedInr) || 0),
      status: 'Pending',
      customerNotes: (data.customerNotes || '').slice(0, 600),
      adminNotes: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function fetchUserBookings(uid: string): Promise<BookingRecord[]> {
  const path = 'bookings';
  try {
    const q = query(collection(db, path), where('userId', '==', uid), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map(mapBookingDoc);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function fetchAllBookingsAdmin(): Promise<BookingRecord[]> {
  const path = 'bookings';
  try {
    const q = query(collection(db, path), limit(150));
    const snap = await getDocs(q);
    return snap.docs.map(mapBookingDoc);
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

function mapBookingDoc(d: { id: string; data: () => Record<string, unknown> }): BookingRecord {
  const data = d.data();
  return {
    id: d.id,
    referenceCode: String(data.referenceCode || ''),
    userId: String(data.userId || ''),
    customerName: String(data.customerName || ''),
    phone: String(data.phone || ''),
    email: String(data.email || ''),
    eventType: data.eventType as BookingRecord['eventType'],
    eventDate: String(data.eventDate || ''),
    venue: String(data.venue || ''),
    guestCount: Number(data.guestCount) || 0,
    packageId: String(data.packageId || ''),
    packageName: String(data.packageName || ''),
    addOnIds: Array.isArray(data.addOnIds) ? data.addOnIds.map(String) : [],
    estimatedInr: Number(data.estimatedInr) || 0,
    status: data.status as BookingStatus,
    customerNotes: String(data.customerNotes || ''),
    adminNotes: String(data.adminNotes || ''),
    createdAtLabel: formatTimestampLabel(data.createdAt),
  };
}

export async function updateBookingStatus(
  id: string,
  status: BookingStatus,
  adminNotes: string,
  isAdminAction: boolean,
): Promise<void> {
  const path = `bookings/${id}`;
  try {
    if (isAdminAction) {
      await updateDoc(doc(db, 'bookings', id), {
        status,
        adminNotes: adminNotes.slice(0, 600),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(doc(db, 'bookings', id), {
        status: 'Cancelled',
        updatedAt: serverTimestamp(),
      });
    }
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}

// --- Contact Inquiries ---
export async function createInquiry(
  inquiry: Omit<ContactInquiry, 'id' | 'status' | 'createdAtLabel'>,
): Promise<string> {
  const id = makeSafeId('inq');
  const path = `inquiries/${id}`;
  try {
    await setDoc(doc(db, 'inquiries', id), {
      name: inquiry.name.slice(0, 100),
      phone: inquiry.phone.slice(0, 15),
      email: (inquiry.email || '').slice(0, 160),
      subject: inquiry.subject.slice(0, 140),
      message: inquiry.message.slice(0, 1200),
      status: 'New',
      createdAt: serverTimestamp(),
    });
    return id;
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, path);
  }
}

export async function fetchAllInquiriesAdmin(): Promise<ContactInquiry[]> {
  const path = 'inquiries';
  try {
    const q = query(collection(db, path), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        name: String(data.name || ''),
        phone: String(data.phone || ''),
        email: String(data.email || ''),
        subject: String(data.subject || ''),
        message: String(data.message || ''),
        status: data.status as InquiryStatus,
        createdAtLabel: formatTimestampLabel(data.createdAt),
      };
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.LIST, path);
  }
}

export async function updateInquiryStatus(id: string, status: InquiryStatus): Promise<void> {
  const path = `inquiries/${id}`;
  try {
    await updateDoc(doc(db, 'inquiries', id), { status });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, path);
  }
}
