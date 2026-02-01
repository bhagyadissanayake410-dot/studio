"use client";
import React, { useState } from 'react';
import { useData } from '@/hooks/use-data';
import type { SyllabusUnit, Topic } from '@/lib/types';
import { Plus, Trash2, Save, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export const SyllabusEditor = () => {
  const { units, addUnit, updateUnit, deleteUnit } = useData();
  const [selectedItem, setSelectedItem] = useState<SyllabusUnit | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);

  const [unitTitle, setUnitTitle] = useState('');
  const [unitId, setUnitId] = useState('');
  const [topics, setTopics] = useState<Topic[]>([]);

  const resetForm = () => {
    setSelectedItem(null);
    setIsAdding(false);
    setUnitTitle('');
    setUnitId('');
    setTopics([]);
  };

  const handleSelectForEdit = (unit: SyllabusUnit) => {
    setSelectedItem(unit);
    setIsAdding(false);
    setUnitId(unit.id.toString());
    setUnitTitle(unit.title);
    setTopics(JSON.parse(JSON.stringify(unit.topics || [])));
  };

  const handleSelectForAdd = () => {
    const newId = units.length > 0 ? Math.max(...units.map(u => u.id)) + 1 : 1;
    resetForm();
    setIsAdding(true);
    setUnitId(newId.toString());
    setTopics([{ id: `${newId}.1`, title: '', pdf: '', video: '', shortNote: '', revisionNote: '', shortNoteStatus: 'Free', revisionNoteStatus: 'Free' }]);
  };
  
  const handleTopicChange = (index: number, field: keyof Topic, value: any) => {
    const newTopics = [...topics];
    (newTopics[index] as any)[field] = value;
    setTopics(newTopics);
  };

  const addTopicRow = () => {
    const newTopicId = `${unitId}.${topics.length + 1}`;
    setTopics([...topics, { id: newTopicId, title: '', pdf: '', video: '', shortNote: '', revisionNote: '', shortNoteStatus: 'Free', revisionNoteStatus: 'Free' }]);
  };

  const removeTopicRow = (index: number) => {
    const newTopics = topics.filter((_, i) => i !== index);
    setTopics(newTopics);
  };
  
  const handleSave = async () => {
    if (!unitId || !unitTitle) {
        alert("Unit ID and Title are required.");
        return;
    }
    setLoading(true);

    const topicsWithParsedPrices = topics.map(topic => ({
      ...topic,
      shortNotePrice: topic.shortNoteStatus === 'Paid' && topic.shortNotePrice ? parseInt(String(topic.shortNotePrice), 10) : undefined,
      revisionNotePrice: topic.revisionNoteStatus === 'Paid' && topic.revisionNotePrice ? parseInt(String(topic.revisionNotePrice), 10) : undefined
    }));

    const data: SyllabusUnit = { id: parseInt(unitId), title: unitTitle, topics: topicsWithParsedPrices };
    
    try {
        if (isAdding) {
            await addUnit(data);
        } else if (selectedItem) {
            await updateUnit(selectedItem.id, data);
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
                <h4 className="font-bold font-headline text-foreground">{isAdding ? 'Add New Unit' : 'Edit Unit'}</h4>
                <Button variant="link" onClick={resetForm} className="text-rose-500 h-auto p-0">Cancel</Button>
            </div>
            <div className="grid grid-cols-4 gap-3">
                <Input type="number" value={unitId} onChange={e => setUnitId(e.target.value)} className="p-4 bg-muted rounded-2xl text-sm font-bold h-auto" placeholder="ID" />
                <Input value={unitTitle} onChange={e => setUnitTitle(e.target.value)} className="col-span-3 p-4 bg-muted rounded-2xl text-sm font-bold h-auto" placeholder="Unit Title" />
            </div>
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <span className="text-xs font-black text-muted-foreground uppercase tracking-widest">Sub-topics</span>
                    <Button variant="link" onClick={addTopicRow} className="text-primary h-auto p-0 text-xs font-bold gap-1"><Plus size={14}/> Add Topic</Button>
                </div>
                {topics.map((topic, idx) => (
                    <div key={idx} className="p-4 bg-muted/50 border border-border rounded-3xl space-y-3 relative">
                       <div className="flex gap-2">
                          <Input placeholder="ID" value={topic.id} onChange={e => handleTopicChange(idx, 'id', e.target.value)} className="w-20 p-2 bg-background rounded-lg text-xs font-bold border h-auto" />
                          <Input placeholder="Topic Name" value={topic.title} onChange={e => handleTopicChange(idx, 'title', e.target.value)} className="flex-1 p-2 bg-background rounded-lg text-xs font-bold border h-auto" />
                       </div>
                       <div className="grid grid-cols-1 gap-2">
                        <Input placeholder="Theory PDF URL" value={topic.pdf} onChange={e => handleTopicChange(idx, 'pdf', e.target.value)} className="w-full p-2 bg-background rounded-lg text-xs border h-auto" />

                        <div className="p-2 bg-background rounded-lg border">
                            <Input placeholder="Short Note URL" value={topic.shortNote} onChange={e => handleTopicChange(idx, 'shortNote', e.target.value)} className="w-full p-2 rounded-lg text-xs border-none h-auto mb-2" />
                            <div className="grid grid-cols-2 gap-2">
                                <Select value={topic.shortNoteStatus || 'Free'} onValueChange={(v: 'Free' | 'Paid') => handleTopicChange(idx, 'shortNoteStatus', v)}>
                                    <SelectTrigger className="h-auto text-xs rounded-md py-1 px-2"><SelectValue/></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Free">Free</SelectItem>
                                        <SelectItem value="Paid">Paid</SelectItem>
                                    </SelectContent>
                                </Select>
                                {topic.shortNoteStatus === 'Paid' && (
                                    <Input type="number" placeholder="Price" value={topic.shortNotePrice || ''} onChange={e => handleTopicChange(idx, 'shortNotePrice', e.target.value)} className="h-auto text-xs rounded-md py-1 px-2" />
                                )}
                            </div>
                        </div>

                        <div className="p-2 bg-background rounded-lg border">
                            <Input placeholder="Revision Note URL" value={topic.revisionNote} onChange={e => handleTopicChange(idx, 'revisionNote', e.target.value)} className="w-full p-2 rounded-lg text-xs border-none h-auto mb-2" />
                            <div className="grid grid-cols-2 gap-2">
                                <Select value={topic.revisionNoteStatus || 'Free'} onValueChange={(v: 'Free' | 'Paid') => handleTopicChange(idx, 'revisionNoteStatus', v)}>
                                    <SelectTrigger className="h-auto text-xs rounded-md py-1 px-2"><SelectValue/></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Free">Free</SelectItem>
                                        <SelectItem value="Paid">Paid</SelectItem>
                                    </SelectContent>
                                </Select>
                                {topic.revisionNoteStatus === 'Paid' && (
                                    <Input type="number" placeholder="Price" value={topic.revisionNotePrice || ''} onChange={e => handleTopicChange(idx, 'revisionNotePrice', e.target.value)} className="h-auto text-xs rounded-md py-1 px-2" />
                                )}
                            </div>
                        </div>
                        
                        <Input placeholder="Video URL" value={topic.video} onChange={e => handleTopicChange(idx, 'video', e.target.value)} className="w-full p-2 bg-background rounded-lg text-xs border h-auto" />
                       </div>
                        <Button variant="ghost" size="icon" onClick={() => removeTopicRow(idx)} className="absolute top-2 right-2 h-7 w-7 text-muted-foreground hover:bg-rose-500/10 hover:text-rose-500">
                           <X size={16} />
                        </Button>
                    </div>
                  ))}
            </div>
            <Button onClick={handleSave} disabled={loading} className="w-full h-auto py-5 bg-[#0f172a] text-white dark:bg-primary dark:text-primary-foreground rounded-[25px] font-black shadow-xl text-base">
                <Save size={18} className="inline mr-2" /> {loading ? "Saving..." : "Save Unit Data"}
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
        <Plus size={20} /> Add New Unit
      </Button>
      {units.map((unit) => (
        <div
          key={unit.id}
          className="p-4 rounded-2xl border border-border bg-card/50 flex justify-between items-center"
        >
          <div
            className="flex-1 cursor-pointer"
            onClick={() => handleSelectForEdit(unit)}
          >
            <span className="text-xs text-muted-foreground font-bold">
              ID {unit.id}
            </span>
            <h4 className="text-sm font-bold text-foreground">{unit.title}</h4>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() =>
              window.confirm('Are you sure you want to delete this unit?') &&
              deleteUnit(unit.id)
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
