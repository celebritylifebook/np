
"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';

interface InteractiveIntroProps {
    onFinished: () => void;
}

const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'morning';
    if (hour < 18) return 'afternoon';
    return 'evening';
};

export function InteractiveIntro({ onFinished }: InteractiveIntroProps) {
    const [step, setStep] = useState(0);
    const [inputValue, setInputValue] = useState('');
    const [isExiting, setIsExiting] = useState(false);
    const [greeting, setGreeting] = useState('');

    useEffect(() => {
        setGreeting(getGreeting());
    }, []);

    const dialogues = [
        {
            text: `Hey Peace, it's Emmanuel. How are you doing this ${greeting}?`,
            hasInput: true,
            buttonText: 'Send'
        },
        {
            text: "I'm so glad to hear that. I made something special for you.",
            hasInput: false,
            buttonText: 'Next'
        },
        {
            text: "It's a little journey through our story, from my eyes to yours.",
            hasInput: false,
            buttonText: 'Continue'
        },
        {
            text: "I'm really excited to share this with you.",
            hasInput: false,
            buttonText: 'Begin Our Story'
        }
    ];

    const handleNext = (e: React.FormEvent) => {
        e.preventDefault();
        setIsExiting(true);
        setTimeout(() => {
            if (step < dialogues.length - 1) {
                setStep(step + 1);
                setInputValue('');
                setIsExiting(false);
            } else {
                onFinished();
            }
        }, 500); // Match animation duration
    };

    const currentDialogue = dialogues[step];

    return (
        <section className="relative flex h-screen w-full flex-col items-center justify-center bg-background p-4 text-center overflow-hidden">
            <form onSubmit={handleNext}>
                 <div
                    key={step}
                    className={cn(
                        'flex flex-col items-center justify-center gap-6 animate-fade-in-up',
                        isExiting && 'animate-fade-out-down'
                    )}
                 >
                    <h2 className="font-headline text-3xl md:text-4xl text-foreground">
                        {currentDialogue.text}
                    </h2>
                    {currentDialogue.hasInput && (
                        <Input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Type your response..."
                            className="w-full max-w-sm text-center"
                            required
                        />
                    )}
                    <Button type="submit" size="lg" className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90">
                        {currentDialogue.buttonText}
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                </div>
            </form>
        </section>
    );
}
