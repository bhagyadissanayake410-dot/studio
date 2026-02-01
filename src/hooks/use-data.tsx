"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
  useCallback,
} from 'react';
import { collection, onSnapshot, setDoc, doc, deleteDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase/client';
import { appId } from '@/lib/firebase/config';
import { INITIAL_SYLLABUS, INITIAL_TESTS } from '@/lib/initial-data';
import type { SyllabusUnit, Test } from '@/lib/types';
import { useAuth } from './use-auth';

interface DataContextType {
  units: SyllabusUnit[];
  tests: Test[];
  loading: boolean;
  updateUnit: (id: number, data: SyllabusUnit) => Promise<void>;
  deleteUnit: (id: number) => Promise<void>;
  addUnit: (data: SyllabusUnit) => Promise<void>;
  updateTest: (id: number, data: Test) => Promise<void>;
  deleteTest: (id: number) => Promise<void>;
  addTest: (data: Test) => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const { user, loading: authLoading } = useAuth();
  const [units, setUnits] = useState<SyllabusUnit[]>([]);
  const [tests, setTests] = useState<Test[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) {
      return;
    }
    // If firebase is not configured, use initial data and stop.
    if (!user || !db) {
      setUnits(INITIAL_SYLLABUS);
      setTests(INITIAL_TESTS);
      setLoading(false);
      return;
    }
    setLoading(true);

    const sRef = collection(db, 'artifacts', appId, 'public', 'data', 'syllabus');
    const sUnsub = onSnapshot(
      sRef,
      (snap) => {
        if (snap.empty) {
          console.log('Syllabus is empty, seeding initial data...');
          const seedData = async () => {
            for (const u of INITIAL_SYLLABUS) {
              await setDoc(
                doc(db, 'artifacts', appId, 'public', 'data', 'syllabus', u.id.toString()),
                u
              );
            }
          };
          seedData();
        } else {
          const data = snap.docs
            .map((d) => d.data() as SyllabusUnit)
            .sort((a, b) => a.id - b.id);
          setUnits(data);
        }
        // Only set loading to false for syllabus once to avoid flicker
        if(loading) setLoading(false);
      },
      (err) => {
        console.error('Syllabus fetch error:', err);
        setUnits(INITIAL_SYLLABUS); // fallback to initial data on error
        setLoading(false);
      }
    );

    const tRef = collection(db, 'artifacts', appId, 'public', 'data', 'tests');
    const tUnsub = onSnapshot(
      tRef,
      (snap) => {
        if (snap.empty) {
          console.log('Tests are empty, seeding initial data...');
          const seedData = async () => {
            for (const t of INITIAL_TESTS) {
              await setDoc(
                doc(db, 'artifacts', appId, 'public', 'data', 'tests', t.id.toString()),
                t
              );
            }
          };
          seedData();
        } else {
          const data = snap.docs
            .map((d) => d.data() as Test)
            .sort((a, b) => a.id - b.id);
          setTests(data);
        }
      },
      (err) => {
        console.error('Tests fetch error:', err)
        setTests(INITIAL_TESTS); // fallback to initial data on error
      }
    );

    return () => {
      sUnsub();
      tUnsub();
    };
  }, [user, authLoading]);

  const collectionPath = (type: 'syllabus' | 'tests', id: string) => {
    if (!db) {
      alert('Firebase is not configured. Cannot save changes.');
      throw new Error('Firestore is not initialized');
    }
    return doc(db, 'artifacts', appId, 'public', 'data', type, id);
  };

  const updateUnit = useCallback(async (id: number, data: SyllabusUnit) => {
    await setDoc(collectionPath('syllabus', id.toString()), data);
  }, []);
  const deleteUnit = useCallback(async (id: number) => {
    await deleteDoc(collectionPath('syllabus', id.toString()));
  }, []);
  const addUnit = useCallback(async (data: SyllabusUnit) => {
    await setDoc(collectionPath('syllabus', data.id.toString()), data);
  }, []);

  const updateTest = useCallback(async (id: number, data: Test) => {
    await setDoc(collectionPath('tests', id.toString()), data);
  }, []);
  const deleteTest = useCallback(async (id: number) => {
    await deleteDoc(collectionPath('tests', id.toString()));
  }, []);
  const addTest = useCallback(async (data: Test) => {
    await setDoc(collectionPath('tests', data.id.toString()), data);
  }, []);

  return (
    <DataContext.Provider
      value={{
        units,
        tests,
        loading,
        updateUnit,
        deleteUnit,
        addUnit,
        updateTest,
        deleteTest,
        addTest,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
