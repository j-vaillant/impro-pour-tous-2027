"use client";

import { FormEvent, useEffect, useState } from "react";

type Member = { initials: string; city: string };

const startingMembers: Member[] = [
  { initials: "ML", city: "Lille" },
  { initials: "SA", city: "Nantes" },
  { initials: "YK", city: "Lyon" },
  { initials: "CB", city: "Tours" },
  { initials: "IN", city: "Paris" },
  { initials: "JR", city: "Rennes" },
  { initials: "AD", city: "Amiens" },
  { initials: "NB", city: "Bordeaux" },
];

function makeInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toLocaleUpperCase("fr-FR");
}

export function DeclarationPanel() {
  const [members, setMembers] = useState<Member[]>(startingMembers);
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const saved = window.localStorage.getItem("impro-2027-member");
    if (!saved) return;

    try {
      const member = JSON.parse(saved) as Partial<Member>;
      if (typeof member.initials === "string" && typeof member.city === "string") {
        setMembers((current) => [...current, member as Member]);
      }
    } catch {
      window.localStorage.removeItem("impro-2027-member");
    }
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const member = { initials: makeInitials(name), city: city.trim() };

    if (!member.initials || !member.city) {
      setMessage("Indiquez un prénom et une ville pour rejoindre le groupe.");
      return;
    }

    window.localStorage.setItem("impro-2027-member", JSON.stringify(member));
    setMembers((current) => [...current.filter((item) => item.initials !== member.initials || item.city !== member.city), member]);
    setMessage(`Bienvenue dans le groupe, ${name.trim()} ! Votre déclaration reste sur cet appareil.`);
    setName("");
    setCity("");
  }

  return (
    <div className="declaration-layout">
      <div className="assembly" aria-label="Aperçu illustratif d’un groupe qui se forme">
        {members.map((member, index) => (
          <div
            className={`member ${message && index === members.length - 1 ? "member-new" : ""}`}
            key={`${member.initials}-${member.city}-${index}`}
          >
            <span>{member.initials}</span>
            <small>{member.city}</small>
          </div>
        ))}
        <div className="member member-open">
          <span>+</span>
          <small>Votre place</small>
        </div>
      </div>

      <form className="declaration-form" onSubmit={submit} noValidate>
        <h2>Je me déclare partant·e</h2>
        <p>Pas de programme à signer. Juste l’envie de trouver un groupe en 2027.</p>
        <label>
          Votre prénom
          <input
            autoComplete="given-name"
            name="name"
            onChange={(event) => setName(event.target.value)}
            placeholder="Camille"
            value={name}
          />
        </label>
        <label>
          Votre ville
          <input
            autoComplete="address-level2"
            name="city"
            onChange={(event) => setCity(event.target.value)}
            placeholder="Clermont-Ferrand"
            value={city}
          />
        </label>
        <button type="submit">Rejoindre le mouvement</button>
        <p className="form-note">Démonstration locale : aucune donnée n’est envoyée.</p>
        <p className="form-message" aria-live="polite">{message}</p>
      </form>
    </div>
  );
}
