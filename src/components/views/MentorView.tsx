import React, { useRef, useState, useEffect } from 'react';
import { Send, Trash2, Loader2, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { sendMentorMessage } from '../../lib/aiClient';

const QUICK_PROMPTS = [
  'Create a 7-day study schedule for my daily time budget',
  'Suggest 3 beginner portfolio projects for my target career',
  'How should I explain a college mini-project in an interview?',
  'Review how to structure my resume as a 3rd-year student',
];

export function MentorView() {
  const {
    profile,
    language,
    mentorMessages,
    addMentorMessage,
    clearMentorHistory,
  } = useApp();

  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [mentorMessages.length, sending]);

  const handleSend = async (text?: string) => {
    const prompt = (text ?? input).trim();
    if (!prompt || sending) return;
    setError('');
    setInput('');
    setSending(true);
    try {
      const historySnapshot = mentorMessages.slice(-8).map((m) => ({
        role: m.role,
        content: m.content,
      }));
      await addMentorMessage('user', prompt);
      const reply = await sendMentorMessage({
        message: prompt,
        careerGoal: profile?.careerGoal || 'Exploring careers',
        existingSkills: profile?.existingSkills || [],
        language,
        history: historySnapshot,
      });
      await addMentorMessage('assistant', reply);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to reach CareerLift Mentor.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <p className="text-xs font-medium text-[#7057E8] mb-1">CareerLift AI Mentor</p>
          <h2 className="text-2xl font-bold tracking-tight text-[#111827]">Ask anything about learning, projects, or interviews</h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Tailored to your goal ({profile?.careerGoal || 'Exploring'}) in{' '}
            {language === 'te' ? 'Telugu' : language === 'hi' ? 'Hindi' : 'English'}.
          </p>
        </div>

        {mentorMessages.length > 0 && (
          <button
            type="button"
            onClick={() => void clearMentorHistory()}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-600 hover:text-red-600 hover:bg-red-50 self-start cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear history
          </button>
        )}
      </div>

      {/* Starter prompts */}
      <div className="flex flex-wrap gap-2">
        {QUICK_PROMPTS.map((q) => (
          <button
            key={q}
            type="button"
            disabled={sending}
            onClick={() => void handleSend(q)}
            className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-[#7057E8] text-xs text-slate-700 transition-colors cursor-pointer"
          >
            {q}
          </button>
        ))}
      </div>

      {error && (
        <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-700">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {/* Chat container */}
      <div className="bg-white border border-slate-200 rounded-xl flex flex-col h-[520px]">
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {mentorMessages.length === 0 ? (
            <div className="h-full flex items-center justify-center text-center text-sm text-slate-500 max-w-md mx-auto">
              Start a conversation about career choices, stuck concepts, weekly planning, resume bullets, or interview prep.
            </div>
          ) : (
            mentorMessages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[82%] rounded-xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#111827] text-white'
                      : 'bg-[#F5F3FF] text-[#111827] border border-slate-200/70'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))
          )}
          {sending && (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-xs text-slate-600 bg-[#F5F3FF] border border-slate-200/70">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#7057E8]" />
                Thinking...
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void handleSend();
          }}
          className="p-3 border-t border-slate-200 flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask CareerLift Mentor a question..."
            className="flex-1 px-4 py-2.5 text-sm border border-slate-300 rounded-lg"
          />
          <button
            type="submit"
            disabled={sending || !input.trim()}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#7057E8] hover:bg-[#5B43D6] text-white text-sm font-semibold disabled:opacity-60 cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
