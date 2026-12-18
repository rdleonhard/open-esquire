"use client";

import Link from "next/link";
import { useState } from "react";
import { questions, ready, spot } from "../lib/genius";

export default function Spotter() {
  const [answers, setAnswers] = useState({});
  const [shown, setShown] = useState(false);

  const visible = questions.filter((q) => !q.onlyIf || q.onlyIf(answers));
  const complete = ready(answers);
  const findings = shown && complete ? spot(answers) : [];

  function choose(question, value) {
    setShown(false);
    setAnswers((current) => {
      if (!question.multi) return { ...current, [question.id]: value };
      const set = new Set(current[question.id] ?? []);
      if (set.has(value)) set.delete(value);
      else set.add(value);
      return { ...current, [question.id]: [...set] };
    });
  }

  return (
    <div className="spot" data-nohash>
      <ol className="spot-qs">
        {visible.map((question, index) => (
          <li key={question.id}>
            <fieldset>
              <legend>
                <span className="spot-n">{String(index + 1).padStart(2, "0")}</span>
                {question.q}
                {question.hint ? <small>{question.hint}</small> : null}
              </legend>
              <div className="spot-opts">
                {question.options.map((option) => {
                  const on = question.multi
                    ? (answers[question.id] ?? []).includes(option.v)
                    : answers[question.id] === option.v;
                  return (
                    <label key={option.v} className={on ? "is-on" : undefined}>
                      <input
                        type={question.multi ? "checkbox" : "radio"}
                        name={`spot-${question.id}`}
                        id={`spot-${question.id}-${option.v}`}
                        checked={on}
                        onChange={() => choose(question, option.v)}
                      />
                      <span>{option.label}</span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>

      <div className="spot-run">
        <button type="button" className="btn" disabled={!complete} onClick={() => setShown(true)}>
          Show the provisions
        </button>
        <p className="fine">
          {complete
            ? "Nothing you select leaves your browser."
            : "Answer each question to continue. Nothing you select leaves your browser."}
        </p>
      </div>

      <div className="spot-out" aria-live="polite">
        {shown && complete ? (
          <>
            <p className="label">
              {findings.length} {findings.length === 1 ? "provision" : "provisions"} to raise with counsel
            </p>
            <ol className="spot-findings">
              {findings.map((finding) => (
                <li key={finding.key} className={finding.proposed ? "is-proposed" : undefined}>
                  <div className="spot-tags">
                    <span className="tag">{finding.proposed ? "Proposed rule" : "Statute"}</span>
                    {finding.when ? <span className="tag tag--when">{finding.when}</span> : null}
                  </div>
                  <h4>{finding.t}</h4>
                  <p>{finding.d}</p>
                  <p className="cite">{finding.cite}</p>
                </li>
              ))}
            </ol>
            <div className="spot-next">
              <p>
                This list flags provisions of a federal statute and proposed rules for discussion. It
                does not determine whether any of them applies to you, and it is not legal advice.
              </p>
              <Link href="/#contact" className="btn">
                Talk through these with counsel
              </Link>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
