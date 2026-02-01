
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft, FileText, Code, Copyright } from 'lucide-react';
import Image from 'next/image';

const logoUrl = 'https://raw.githubusercontent.com/skeducation/logo/main/logo.png';

export default function AboutPage() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-slate-50">
       <header className="bg-white p-4 shadow-sm sticky top-0 z-10 flex items-center">
          <Button asChild variant="ghost" size="icon">
            <Link href="/">
              <ChevronLeft />
            </Link>
          </Button>
          <h1 className="text-lg font-bold font-headline mx-auto">About App</h1>
          <div className="w-10"></div>
      </header>
      <main className="p-6 text-center">
        <div className="bg-white p-8 rounded-[40px] shadow-sm flex flex-col items-center">
            <div className="w-24 h-24 rounded-3xl overflow-hidden bg-slate-100 p-2 border border-slate-200 mb-4">
                <Image
                src={logoUrl}
                alt="SK Logo"
                width={80}
                height={80}
                className="w-full h-full object-cover rounded-xl"
                />
            </div>
            <h2 className="text-2xl font-black font-headline text-slate-800">EconMaster SK</h2>
            <p className="text-slate-500">Version 1.0.0</p>
        </div>

        <div className="mt-8 space-y-3 text-left">
            <Link href="/privacy" className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm transition-colors hover:bg-slate-50">
                <div className="p-3 bg-slate-100 rounded-xl">
                    <FileText className="text-slate-500"/>
                </div>
                <div className="flex-1">
                    <h3 className="font-bold text-slate-800">Privacy Policy</h3>
                    <p className="text-xs text-slate-500">How we handle your data for AdMob and other services.</p>
                </div>
                <ChevronLeft className="text-slate-400 rotate-180" />
            </Link>
            <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm">
                <div className="p-3 bg-slate-100 rounded-xl">
                    <Copyright className="text-slate-500"/>
                </div>
                <div>
                    <h3 className="font-bold text-slate-800">Copyright</h3>
                    <p className="text-xs text-slate-500">&copy; {currentYear} S K Education. All rights reserved.</p>
                </div>
            </div>
             <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm">
                <div className="p-3 bg-slate-100 rounded-xl">
                    <Code className="text-slate-500"/>
                </div>
                <div>
                    <h3 className="font-bold text-slate-800">Developer</h3>
                    <p className="text-xs text-slate-500">Sanjeewa Kanduboda Arachchi | B B & S THECH</p>
                </div>
            </div>
        </div>
      </main>
    </div>
  );
}
