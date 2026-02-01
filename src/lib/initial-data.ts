import type { SyllabusUnit, Test, ImagePlaceholder } from './types';

export const INITIAL_HERO_IMAGES: ImagePlaceholder[] = [
  {
    "id": "hero-1",
    "description": "A group of students collaborating and learning together.",
    "imageUrl": "https://images.unsplash.com/photo-1523240795612-9a054b0db644?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGxlYXJuaW5nfGVufDB8fHx8MTc3MDA3MTU4MXww&ixlib=rb-4.1.0&q=80&w=1080",
    "imageHint": "students learning"
  },
  {
    "id": "hero-2",
    "description": "Students studying together in a bright, modern library.",
    "imageUrl": "https://images.unsplash.com/photo-1543269865-cbf427effbad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzdHVkeSUyMGdyb3VwfGVufDB8fHx8MTc3MDA3MTYxNXww&ixlib=rb-4.1.0&q=80&w=1080",
    "imageHint": "study group"
  },
  {
    "id": "hero-3",
    "description": "A university lecture hall focused on an economics class.",
    "imageUrl": "https://images.unsplash.com/photo-1571260899104-646db413c3b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxlY29ub21pY3MlMjBjbGFzc3Jvb218ZW58MHx8fHwxNzcwMDcxNTM1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    "imageHint": "economics classroom"
  }
];

export const INITIAL_SYLLABUS: SyllabusUnit[] = [
  { 
    id: 1, 
    title: "ආර්ථික විද්‍යාව හැඳින්වීම", 
    topics: [
      { id: "1.1", title: "මූලික ආර්ථික ප්‍රශ්න", pdf: "https://example.com/theory1.pdf", video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", shortNote: "https://example.com/short1.pdf", revisionNote: "https://example.com/rev1.pdf", shortNoteStatus: 'Paid', shortNotePrice: 50, revisionNoteStatus: 'Free' }, 
      { id: "1.2", title: "ආර්ථික පද්ධති වර්ගීකරණය", pdf: "https://example.com/theory2.pdf", video: "", shortNote: "https://example.com/short2.pdf", revisionNote: "https://example.com/rev2.pdf", shortNoteStatus: 'Free', revisionNoteStatus: 'Paid', revisionNotePrice: 75 }
    ] 
  },
  { 
    id: 2, 
    title: "සම්පත් හිඟකම හා පිරිවැය", 
    topics: [
      { id: "2.1", title: "සම්පත් සහ හිඟකම", pdf: "https://example.com/theory3.pdf", video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", shortNote: "https://example.com/short3.pdf", revisionNote: "https://example.com/rev3.pdf" },
      { id: "2.2", title: "අවස්ථා පිරිවැය", pdf: "https://example.com/theory4.pdf", video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", shortNote: "https://example.com/short4.pdf", revisionNote: "https://example.com/rev4.pdf" }
    ] 
  },
  { 
    id: 3, 
    title: "ඉල්ලුම සහ සැපයුම", 
    topics: [
      { id: "3.1", title: "ඉල්ලුම් විග්‍රහය", pdf: "https://example.com/theory5.pdf", video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", shortNote: "https://example.com/short5.pdf", revisionNote: "https://example.com/rev5.pdf" },
      { id: "3.2", title: "සැපයුම් විග්‍රහය", pdf: "https://example.com/theory6.pdf", video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", shortNote: "https://example.com/short6.pdf", revisionNote: "https://example.com/rev6.pdf" }
    ] 
  },
  { 
    id: 4, 
    title: "නම්‍යතාවය", 
    topics: [
      { id: "4.1", title: "ඉල්ලුමේ මිල නම්‍යතාවය", pdf: "https://example.com/theory7.pdf", video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", shortNote: "https://example.com/short7.pdf", revisionNote: "https://example.com/rev7.pdf" }
    ] 
  },
  { 
    id: 5, 
    title: "වෙළඳපොළ සමතුලිතය", 
    topics: [
      { id: "5.1", title: "සමතුලිත මිල හා ප්‍රමාණය", pdf: "https://example.com/theory8.pdf", video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", shortNote: "https://example.com/short8.pdf", revisionNote: "https://example.com/rev8.pdf" }
    ] 
  },
  { 
    id: 6, 
    title: "නිෂ්පාදන පිරිවැය හා ආදායම", 
    topics: [
      { id: "6.1", title: "කෙටි කාලීන නිෂ්පාදනය", pdf: "https://example.com/theory9.pdf", video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", shortNote: "https://example.com/short9.pdf", revisionNote: "https://example.com/rev9.pdf" }
    ] 
  },
  { 
    id: 7, 
    title: "වෙළඳපොළ ව්‍යුහය", 
    topics: [
      { id: "7.1", title: "පූර්ණ තරඟකාරී වෙළඳපොළ", pdf: "https://example.com/theory10.pdf", video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", shortNote: "https://example.com/short10.pdf", revisionNote: "https://example.com/rev10.pdf" }
    ] 
  },
  { 
    id: 8, 
    title: "ජාතික ගිණුම්කරණය", 
    topics: [
      { id: "8.1", title: "දළ දේශීය නිෂ්පාදිතය (GDP)", pdf: "https://example.com/theory11.pdf", video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", shortNote: "https://example.com/short11.pdf", revisionNote: "https://example.com/rev11.pdf" }
    ] 
  },
  { 
    id: 9, 
    title: "සමස්ත ඉල්ලුම හා සමස්ත සැපයුම", 
    topics: [
      { id: "9.1", title: "සමස්ත ඉල්ලුම් වක්‍රය", pdf: "https://example.com/theory12.pdf", video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", shortNote: "https://example.com/short12.pdf", revisionNote: "https://example.com/rev12.pdf" }
    ] 
  },
  { 
    id: 10, 
    title: "මුදල් හා බැංකු පද්ධතිය", 
    topics: [
      { id: "10.1", title: "මුදලේ කාර්යයන්", pdf: "https://example.com/theory13.pdf", video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", shortNote: "https://example.com/short13.pdf", revisionNote: "https://example.com/rev13.pdf" }
    ] 
  },
  { 
    id: 11, 
    title: "රාජ්‍ය මූල්‍යය", 
    topics: [
      { id: "11.1", title: "රාජ්‍ය වියදම් හා ආදායම්", pdf: "https://example.com/theory14.pdf", video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", shortNote: "https://example.com/short14.pdf", revisionNote: "https://example.com/rev14.pdf" }
    ] 
  },
  { 
    id: 12, 
    title: "ජාත්‍යන්තර වෙළඳාම", 
    topics: [
      { id: "12.1", title: "සාපේක්ෂ වාසි න්‍යාය", pdf: "https://example.com/theory15.pdf", video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ", shortNote: "https://example.com/short15.pdf", revisionNote: "https://example.com/rev15.pdf" }
    ] 
  }
];

export const INITIAL_TESTS: Test[] = [
  { id: 1, title: "Unit 01 - MCQ Test", sub: "ප්‍රශ්න 20", link: "https://forms.gle/samplelink", status: "Free" },
  { id: 2, title: "Mid-term Model Paper 01", sub: "ප්‍රශ්න 50", link: "https://forms.gle/samplelink2", status: "Paid", price: 200 },
  { id: 3, title: "Unit 02 - MCQ Test", sub: "ප්‍රශ්න 25", link: "https://forms.gle/samplelink3", status: "Free" },
  { id: 4, title: "End-of-term Model Paper", sub: "MCQ + Structured", link: "https://forms.gle/samplelink4", status: "Paid", price: 350 }
];
