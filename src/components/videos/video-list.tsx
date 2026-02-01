"use client";
import React from 'react';
import type { Topic, SyllabusUnit } from '@/lib/types';
import { VideoItem } from './video-item';

interface VideoListProps {
  units: SyllabusUnit[];
  searchTerm: string;
  onContentSelect: (topic: Topic, mode: 'video') => void;
}

export const VideoList: React.FC<VideoListProps> = ({ units, searchTerm, onContentSelect }) => {
    const allVideos: { topic: Topic; unitTitle: string }[] = [];
    units.forEach(unit => {
        unit.topics?.forEach(topic => {
            if (topic.video) {
                allVideos.push({ topic, unitTitle: unit.title });
            }
        });
    });

    const filteredVideos = allVideos.filter(item => 
        item.topic.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        item.unitTitle.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div className="space-y-4">
      {filteredVideos.map(({ topic, unitTitle }) => (
        <VideoItem
          key={topic.id}
          topic={topic}
          unitTitle={unitTitle}
          onSelect={(t) => onContentSelect(t, 'video')}
        />
      ))}
    </div>
  );
};
