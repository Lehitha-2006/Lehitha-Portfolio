import { useState, type FormEvent } from 'react';
import { Mail, Check, Copy, MapPin, Send } from 'lucide-react';
import { LINKEDIN_URL } from '../../data/profileData';
import type { ProfileData } from '../../types/portfolio';

export function ContactPanel({ profile }: { profile: ProfileData }) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(profile.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    const body = [
      `Name: ${contactForm.name}`,
      `Email: ${contactForm.email}`,
      '',
      contactForm.message
    ].join('\n');
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(contactForm.subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EFE4D4] text-[#8B5A2B] text-xs font-semibold">
          <Mail className="w-3.5 h-3.5 text-[#D96B27]" /> Contact Corner
        </span>
        <h2
          className="text-2xl sm:text-3xl font-bold text-[#2C221E] mt-3"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Get In Touch
        </h2>
        <p className="text-xs text-[#6C584C] mt-1">
          Open to software engineering, data engineering, and machine learning internships &amp; collaborations.
        </p>
      </div>

      {/* Direct Email & Location Card */}
      <div className="p-4 rounded-2xl bg-[#F5ECE0] border border-[#DFCBB2] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-medium text-[#7A6658]">Email Address</div>
            <a
              href={`mailto:${profile.email}`}
              className="text-sm font-bold text-[#2C221E] hover:text-[#D96B27] transition-colors"
            >
              {profile.email}
            </a>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="px-3 py-1.5 rounded-full bg-[#FAF5EE] border border-[#DFCBB2] text-xs font-semibold text-[#2C221E] hover:bg-[#EFE4D4] inline-flex items-center gap-1"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#5C7C54]" /> Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Copy
                </>
              )}
            </button>
            <a
              href={`mailto:${profile.email}`}
              className="px-3.5 py-1.5 rounded-full bg-[#D96B27] text-white text-xs font-semibold hover:bg-[#B85314]"
            >
              Email Me
            </a>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-[#E4D4BF] text-xs text-[#5C493E]">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <MapPin className="w-3.5 h-3.5 text-[#D96B27]" /> {profile.location}
          </span>

          <div className="flex items-center gap-2">
            <a
              href={LINKEDIN_URL}
              rel="noopener noreferrer"
              className="px-2.5 py-1 rounded-full bg-[#FAF5EE] border border-[#DFCBB2] font-semibold hover:border-[#D96B27]"
            >
              LinkedIn
            </a>
            <a
              href={profile.socials.github}
              rel="noopener noreferrer"
              className="px-2.5 py-1 rounded-full bg-[#FAF5EE] border border-[#DFCBB2] font-semibold hover:border-[#D96B27]"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Contact Message Form */}
      <form onSubmit={handleContactSubmit} className="space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-[#5C493E] mb-1">
              Your Name
            </label>
            <input
              type="text"
              required
              value={contactForm.name}
              onChange={(e) =>
                setContactForm({ ...contactForm, name: e.target.value })
              }
              placeholder="Jane Doe"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF5EE] border border-[#DFCBB2] text-xs text-[#2C221E] focus:outline-none focus:border-[#D96B27]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-[#5C493E] mb-1">
              Your Email
            </label>
            <input
              type="email"
              required
              value={contactForm.email}
              onChange={(e) =>
                setContactForm({ ...contactForm, email: e.target.value })
              }
              placeholder="jane@company.com"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF5EE] border border-[#DFCBB2] text-xs text-[#2C221E] focus:outline-none focus:border-[#D96B27]"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#5C493E] mb-1">
            Subject
          </label>
          <input
            type="text"
            required
            value={contactForm.subject}
            onChange={(e) =>
              setContactForm({ ...contactForm, subject: e.target.value })
            }
            placeholder="Internship / Collaboration Opportunity"
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF5EE] border border-[#DFCBB2] text-xs text-[#2C221E] focus:outline-none focus:border-[#D96B27]"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#5C493E] mb-1">
            Message
          </label>
          <textarea
            rows={3}
            required
            value={contactForm.message}
            onChange={(e) =>
              setContactForm({ ...contactForm, message: e.target.value })
            }
            placeholder="Write your message here..."
            className="w-full px-3.5 py-2.5 rounded-xl bg-[#FAF5EE] border border-[#DFCBB2] text-xs text-[#2C221E] focus:outline-none focus:border-[#D96B27] resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-full bg-[#2C221E] hover:bg-[#D96B27] text-[#FAF5EE] text-xs font-semibold transition-colors inline-flex items-center justify-center gap-2 shadow-sm"
        >
          <Send className="w-3.5 h-3.5" />
          Open Email Draft
        </button>
      </form>
    </div>
  );
}