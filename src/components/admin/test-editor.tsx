"use client";
import React, { useState } from 'react';
import { useData } from '@/hooks/use-data';
import type { Test } from '@/lib/types';
import { Plus, Trash2, Save } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export const TestEditor = () => {
  const { tests, addTest, updateTest, deleteTest } = useData();
  const [selectedItem, setSelectedItem] = useState<Test | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);

  const [testTitle, setTestTitle] = useState('');
  const [testSub, setTestSub] = useState('');
  const [testId, setTestId] = useState('');
  const [testLink, setTestLink] = useState('');
  const [testStatus, setTestStatus] = useState<Test['status']>('Free');
  const [testPrice, setTestPrice] = useState('');

  const resetForm = () => {
    setSelectedItem(null);
    setIsAdding(false);
    setTestTitle('');
    setTestSub('');
    setTestId('');
    setTestLink('');
    setTestStatus('Free');
    setTestPrice('');
  };

  const handleSelectForEdit = (test: Test) => {
    setSelectedItem(test);
    setIsAdding(false);
    setTestId(test.id.toString());
    setTestTitle(test.title);
    setTestSub(test.sub);
    setTestLink(test.link);
    setTestStatus(test.status || 'Free');
    setTestPrice(test.price?.toString() || '');
  };

  const handleSelectForAdd = () => {
    const newId = tests.length > 0 ? Math.max(...tests.map(t => t.id)) + 1 : 1;
    resetForm();
    setIsAdding(true);
    setTestId(newId.toString());
  };
  
  const handleSave = async () => {
    if (!testId || !testTitle) {
        alert("Test ID and Title are required.");
        return;
    }
    setLoading(true);
    const data: Test = { 
        id: parseInt(testId), 
        title: testTitle, 
        sub: testSub, 
        link: testLink,
        status: testStatus,
        price: testStatus === 'Paid' && testPrice ? parseInt(testPrice) : undefined
    };
    try {
        if (isAdding) {
            await addTest(data);
        } else if (selectedItem) {
            await updateTest(selectedItem.id, data);
        }
        alert("Success!");
        resetForm();
    } catch(err) {
        console.error(err);
        alert("An error occurred.");
    } finally {
        setLoading(false);
    }
  };

  if (isAdding || selectedItem) {
    return (
        <div className="space-y-4">
            <div className="flex justify-between items-center mb-2">
                <h4 className="font-bold font-headline text-foreground">{isAdding ? 'Add New Test' : 'Edit Test'}</h4>
                <Button variant="link" onClick={resetForm} className="text-rose-500 h-auto p-0">Cancel</Button>
            </div>
            <div className="grid grid-cols-4 gap-3">
                <Input type="number" value={testId} onChange={e => setTestId(e.target.value)} className="p-4 bg-muted rounded-2xl text-sm font-bold h-auto" placeholder="ID" />
                <Input value={testTitle} onChange={e => setTestTitle(e.target.value)} className="col-span-3 p-4 bg-muted rounded-2xl text-sm font-bold h-auto" placeholder="Test Title" />
            </div>
            <Input value={testSub} onChange={e => setTestSub(e.target.value)} className="w-full p-4 bg-muted rounded-2xl text-sm font-bold h-auto" placeholder="Subtitle (e.g. ප්‍රශ්න 20)" />
            <Input value={testLink} onChange={e => setTestLink(e.target.value)} className="w-full p-4 bg-muted rounded-2xl text-sm h-auto" placeholder="Test URL" />
            
            <div className="grid grid-cols-2 gap-3">
              <Select value={testStatus} onValueChange={(v: Test['status']) => setTestStatus(v)}>
                  <SelectTrigger className="w-full p-4 bg-muted rounded-2xl text-sm font-bold h-auto border-transparent focus-visible:ring-primary"><SelectValue placeholder="Status" /></SelectTrigger>
                  <SelectContent>
                      <SelectItem value="Free">Free</SelectItem>
                      <SelectItem value="Paid">Paid</SelectItem>
                  </SelectContent>
              </Select>
              {testStatus === 'Paid' && (
                  <Input type="number" value={testPrice} onChange={e => setTestPrice(e.target.value)} className="p-4 bg-muted rounded-2xl text-sm font-bold h-auto" placeholder="Price (LKR)" />
              )}
            </div>

            <Button onClick={handleSave} disabled={loading} className="w-full h-auto py-5 bg-[#0f172a] text-white dark:bg-primary dark:text-primary-foreground rounded-[25px] font-black shadow-xl text-base">
                <Save size={18} className="inline mr-2" /> {loading ? "Saving..." : "Save Test Data"}
            </Button>
        </div>
    )
  }

  return (
    <div className="space-y-4">
      <Button
        onClick={handleSelectForAdd}
        className="w-full h-auto p-4 border-2 border-dashed border-primary/20 rounded-2xl text-primary font-bold flex items-center justify-center gap-2 hover:bg-primary/10 bg-transparent shadow-none"
      >
        <Plus size={20} /> Add New Test
      </Button>
      {tests.map((test) => (
        <div
          key={test.id}
          className="p-4 rounded-2xl border border-border bg-card/50 flex justify-between items-center"
        >
          <div
            className="flex-1 cursor-pointer"
            onClick={() => handleSelectForEdit(test)}
          >
            <span className="text-xs text-muted-foreground font-bold">
              ID {test.id}
            </span>
            <h4 className="text-sm font-bold text-foreground">{test.title}</h4>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() =>
              window.confirm('Are you sure you want to delete this test?') &&
              deleteTest(test.id)
            }
            className="text-muted-foreground hover:text-rose-500 h-8 w-8"
          >
            <Trash2 size={18} />
          </Button>
        </div>
      ))}
    </div>
  );
};
