"use client";
import React, { useState } from 'react';
import { useData } from '@/hooks/use-data';
import type { ImagePlaceholder } from '@/lib/types';
import { Plus, Trash2, Save, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Image from 'next/image';

export const ImageEditor = () => {
  const { heroImages, addHeroImage, updateHeroImage, deleteHeroImage } = useData();
  const [selectedItem, setSelectedItem] = useState<ImagePlaceholder | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);

  const [currentImage, setCurrentImage] = useState<Partial<ImagePlaceholder>>({});

  const resetForm = () => {
    setSelectedItem(null);
    setIsAdding(false);
    setCurrentImage({});
  };

  const handleSelectForEdit = (image: ImagePlaceholder) => {
    setSelectedItem(image);
    setIsAdding(false);
    setCurrentImage(JSON.parse(JSON.stringify(image)));
  };

  const handleSelectForAdd = () => {
    resetForm();
    setIsAdding(true);
    setCurrentImage({ id: `hero-${Date.now()}` });
  };
  
  const handleFieldChange = (field: keyof ImagePlaceholder, value: any) => {
    setCurrentImage(prev => ({...prev, [field]: value}));
  };

  const handleSave = async () => {
    if (!currentImage.id || !currentImage.imageUrl || !currentImage.description) {
        alert("ID, Image URL and Description are required.");
        return;
    }
    setLoading(true);

    const data: ImagePlaceholder = currentImage as ImagePlaceholder;
    
    try {
        if (isAdding) {
            await addHeroImage(data);
        } else if (selectedItem) {
            await updateHeroImage(selectedItem.id, data);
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
                <h4 className="font-bold font-headline text-foreground">{isAdding ? 'Add New Image' : 'Edit Image'}</h4>
                <Button variant="link" onClick={resetForm} className="text-rose-500 h-auto p-0">Cancel</Button>
            </div>
            
            <div className="space-y-3">
                <Input value={currentImage.id || ''} onChange={e => handleFieldChange('id', e.target.value)} className="p-4 bg-muted rounded-2xl text-sm font-bold h-auto" placeholder="Unique ID (e.g. hero-4)" />
                <Input value={currentImage.imageUrl || ''} onChange={e => handleFieldChange('imageUrl', e.target.value)} className="p-4 bg-muted rounded-2xl text-sm h-auto" placeholder="Image URL" />
                {currentImage.imageUrl && (
                    <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-muted">
                        <Image src={currentImage.imageUrl} alt="preview" fill className="object-cover" />
                    </div>
                )}
                <Input value={currentImage.description || ''} onChange={e => handleFieldChange('description', e.target.value)} className="p-4 bg-muted rounded-2xl text-sm h-auto" placeholder="Description (for accessibility)" />
                <Input value={currentImage.imageHint || ''} onChange={e => handleFieldChange('imageHint', e.target.value)} className="p-4 bg-muted rounded-2xl text-sm h-auto" placeholder="AI Hint (e.g. 'study group')" />
            </div>

            <Button onClick={handleSave} disabled={loading} className="w-full h-auto py-5 bg-[#0f172a] text-white dark:bg-primary dark:text-primary-foreground rounded-[25px] font-black shadow-xl text-base">
                <Save size={18} className="inline mr-2" /> {loading ? "Saving..." : "Save Image Data"}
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
        <Plus size={20} /> Add New Image
      </Button>
      {heroImages.map((image) => (
        <div
          key={image.id}
          className="p-4 rounded-2xl border border-border bg-card flex justify-between items-center gap-4"
        >
            <div className="relative w-20 h-12 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                <Image src={image.imageUrl} alt={image.description} fill className="object-cover" />
            </div>
          <div
            className="flex-1 cursor-pointer min-w-0"
            onClick={() => handleSelectForEdit(image)}
          >
            <h4 className="text-sm font-bold text-foreground truncate">{image.description}</h4>
             <p className="text-xs text-muted-foreground font-bold truncate">
              ID: {image.id}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() =>
              window.confirm('Are you sure you want to delete this image?') &&
              deleteHeroImage(image.id)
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
