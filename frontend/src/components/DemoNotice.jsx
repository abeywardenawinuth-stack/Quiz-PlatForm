import { DEMO_MODE } from "../lib/demoData";

const ACCOUNTS = {
  STUDENT: "student@quizplatform.com and the password student123",
  ADMIN: "admin@quizplatform.com and the password admin123",
};

/** Tells visitors of the public demo how to sign in. Shown only in demo builds. */
export default function DemoNotice({ role }) {
  if (!DEMO_MODE) return null;
  return (
    <p style={{ margin: "0 0 16px", padding: "10px 14px", borderRadius: 10, background: "#e7f5ec", color: "#1b4332", fontSize: 14, lineHeight: 1.5 }}>
      Demo with example data, saved only in your browser. Sign in with {ACCOUNTS[role]}.
    </p>
  );
}
