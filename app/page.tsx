import { ArrowUpRight, Check, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

const checkpoints = ["Prompt", "Build", "Test", "Ship"];

export default function Home() {
  return (
    <main className="starter-shell">
      <section className="starter-stage" aria-labelledby="starter-title">
        <header className="starter-topbar">
          <div className="brand-mark" aria-hidden="true">
            BB
          </div>
          <p>Build Battle Starter</p>
          <Button asChild variant="outline" size="sm">
            <a href="https://vercel.com/new" target="_blank" rel="noreferrer">
              Deploy
              <ArrowUpRight data-icon="inline-end" />
            </a>
          </Button>
        </header>

        <div className="starter-grid">
          <div className="starter-copy">
            <div className="sparkline" aria-hidden="true">
              <Sparkles />
              <span>ready</span>
            </div>
            <h1 id="starter-title">Your battle build starts here.</h1>
            <p>
              Replace this screen with the prompt-specific browser app, keep the core interaction
              playable, and ship the public HTTPS URL.
            </p>
          </div>

          <div className="prompt-card" aria-label="Prompt workspace">
            <div className="prompt-card-head">
              <span>prompt</span>
              <span>00:20:00</span>
            </div>
            <p>Drop the battle prompt into this canvas and build the playable first screen.</p>
            <div className="prompt-slots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>

        <ol className="checkpoint-list" aria-label="Submission checklist">
          {checkpoints.map((checkpoint) => (
            <li key={checkpoint}>
              <Check aria-hidden="true" />
              <span>{checkpoint}</span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
