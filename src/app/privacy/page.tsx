
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-slate-50">
       <header className="bg-white p-4 shadow-sm sticky top-0 z-10 flex items-center">
         <Button asChild variant="ghost" size="icon">
            <Link href="/about">
              <ChevronLeft />
            </Link>
          </Button>
          <h1 className="text-lg font-bold font-headline mx-auto">Privacy Policy</h1>
          <div className="w-10"></div>
      </header>
      <main className="p-6 text-sm text-slate-700 space-y-4 pb-12">
        <p className="font-bold">Effective date: July 26, 2024</p>
        
        <p>
          S K Education ("us", "we", or "our") operates the EconMaster SK mobile application (the "Service").
        </p>

        <p>
          This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.
        </p>
        <p>
          We use your data to provide and improve the Service. By using the Service, you agree to the collection and use of information in accordance with this policy.
        </p>

        <h2 className="font-bold text-base text-slate-800 pt-4">Information Collection And Use</h2>
        <p>
          We collect several different types of information for various purposes to provide and improve our Service to you.
        </p>

        <h3 className="font-semibold text-slate-800 pt-2">Types of Data Collected</h3>

        <h4>Personal Data</h4>
        <p>
          While using our Service, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you ("Personal Data"). Personally identifiable information may include, but is not limited to:
        </p>
        <ul className="list-disc list-inside pl-4">
            <li>Email address</li>
            <li>First name and last name</li>
            <li>Phone number</li>
            <li>Usage Data</li>
        </ul>

        <h4>Usage Data</h4>
        <p>
          We may also collect information how the Service is accessed and used ("Usage Data"). This Usage Data may include information such as your computer's Internet Protocol address (e.g. IP address), browser type, browser version, the pages of our Service that you visit, the time and date of your visit, the time spent on those pages, unique device identifiers and other diagnostic data.
        </p>
        
        <h2 className="font-bold text-base text-slate-800 pt-4">Use of Data</h2>
        <p>
          EconMaster SK uses the collected data for various purposes:
        </p>
         <ul className="list-disc list-inside pl-4">
            <li>To provide and maintain the Service</li>
            <li>To notify you about changes to our Service</li>
            <li>To provide customer care and support</li>
            <li>To provide analysis or valuable information so that we can improve the Service</li>
            <li>To monitor the usage of the Service</li>
            <li>To detect, prevent and address technical issues</li>
        </ul>

        <h2 className="font-bold text-base text-slate-800 pt-4">Service Providers</h2>
        <p>
          We may employ third party companies and individuals to facilitate our Service ("Service Providers"), to provide the Service on our behalf, to perform Service-related services or to assist us in analyzing how our Service is used.
        </p>
        <p>
          One such provider is Google AdMob, which we use to display advertisements in our app. AdMob may collect and use data for personalized advertising.
        </p>
        <p>
          For more information on how Google uses data, please visit <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-sky-600 underline">How Google uses data when you use our partners' sites or apps</a>.
        </p>

        <h2 className="font-bold text-base text-slate-800 pt-4">Security Of Data</h2>
        <p>
          The security of your data is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
        </p>
        
        <h2 className="font-bold text-base text-slate-800 pt-4">Changes To This Privacy Policy</h2>
        <p>
          We may update our Privacy Policy from time to time. We will let you know via a prominent notice on our Service, prior to the change becoming effective and update the "effective date" at the top of this Privacy Policy.
        </p>
        <p>
          You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
        </p>

        <h2 className="font-bold text-base text-slate-800 pt-4">යෙදුම භාවිතා කරන්නේ කෙසේද? (How to Use This App)</h2>
        <p>
          මෙම යෙදුම 2026 A/L ආර්ථික විද්‍යාව හදාරන සිසුන් සඳහා නිර්මාණය කර ඇත.
        </p>
        <ul className="list-disc list-inside pl-4 space-y-2">
          <li>
            <b>න්‍යාය (Syllabus):</b> මෙහිදී ඔබට විෂය නිර්දේශයට අදාළ සියලුම පාඩම් ඒකක සොයාගත හැක. එක් එක් පාඩම සඳහා Theory Notes, Short Notes, සහ Revision Notes ලබා ගත හැක. සමහර සටහන් සඳහා ගෙවීමක් කිරීමට අවශ්‍ය විය හැක.
          </li>
          <li>
            <b>වීඩියෝ (Videos):</b> සියලුම පාඩම් වලට අදාළ වීඩියෝ පාඩම් මෙතනින් නරඹන්න.
          </li>
          <li>
            <b>පරීක්ෂණ (Tests):</b> ඔබේ දැනුම පරීක්ෂා කර ගැනීම සඳහා ඒකක පරීක්ෂණ සහ ආදර්ශ ප්‍රශ්න පත්‍ර මෙහි අන්තර්ගත වේ. සමහර ප්‍රශ්න පත්‍ර සඳහා ගෙවීමක් කිරීමට අවශ්‍ය විය හැක.
          </li>
        </ul>

        <h2 className="font-bold text-base text-slate-800 pt-4">Contact Us</h2>
         <p>
          If you have any questions about this Privacy Policy, please contact us:
        </p>
        <ul className="list-disc list-inside pl-4">
            <li>By email: s.kanduboda@gmail.com</li>
            <li>By phone number: 0775510106</li>
        </ul>

      </main>
    </div>
  );
}
