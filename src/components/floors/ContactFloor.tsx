import React from "react";
import { Code2, FileText, Mail, Network } from "lucide-react";
import profile from "../../data/profile.json";
import contact from "../../data/contact.json";
import { FloorLabel } from "../common/FloorLabel";
import { ContactCard } from "../common/ContactCard";

export function ContactFloor() {
  return (
    <section className="floor floor--contact" id="contact-floor">
      <FloorLabel
        eyebrow="07 / leave a note"
        title="Contact me"
        copy="For a collaboration, a conversation, or simply a good technical question."
      />

      <div className="contact-wire">
        <ContactCard
          icon={<FileText size={24} />}
          label="Balakumaran S S"
          sub="name"
        />
        <ContactCard
          href={profile.socialLinks[0].url}
          icon={<Network size={24} />}
          label="LinkedIn"
          sub="connect"
        />
        <ContactCard
          href={profile.socialLinks[1].url}
          icon={<Code2 size={24} />}
          label="GitHub"
          sub="repositories"
        />
        <ContactCard
          href={`mailto:${contact.email}`}
          icon={<Mail size={24} />}
          label="Email"
          sub="write a note"
        />
        <ContactCard
          icon={<FileText size={24} />}
          label="Resume"
          sub="coming soon"
        />
      </div>

      <div className="footer-plaque">
        BALAKUMARAN S S — 2026 — BUILT WITH PIXELS &amp; CODE
      </div>

      <span className="floor__number">07</span>
    </section>
  );
}

