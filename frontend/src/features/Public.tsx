import { useState, type FormEvent } from "react";
import {
  Link,
  Navigate,
  useNavigate,
  useParams,
  useSearchParams,
} from "react-router-dom";
import { Art } from "../art/Art";
import { Brand, DictSelect, I } from "../components/ui";
import { GoogleAuthButton } from "../components/GoogleAuthButton";
import { classes, hasWorld, range, ridge } from "../curriculum/classes";
import { boardNames, gradeName } from "../data/catalog";
import { useSession } from "../store/local";
import {
  homeFor,
  listStudents,
  signIn,
  signInWithGoogle,
  signUp,
  type Profile,
  type Registration,
} from "../services/auth";

const steps = ["register", "board", "class", "preferences"];
const headings = [
  "Begin your learning journey.",
  "Choose your curriculum.",
  "Choose your class.",
  "How do you like to learn?",
];
const preferences = [
  "Illustrated stories",
  "Visual experiments",
  "Listen and learn",
  "Guided practice",
];
function pathFor(index: number) {
  return index === 0 ? "/register" : "/onboarding/" + steps[index];
}

export function Onboarding({ sign = false }: { sign?: boolean }) {
  const navigate = useNavigate();
  const { step = "register" } = useParams();
  const [query] = useSearchParams();
  const requestedClass = classes.find((c) => c.id === query.get("class"));
  const index = steps.indexOf(step);
  const { enter, profile, set, notice } = useSession();
  const [students] = useState(listStudents);
  const [selected, pick] = useState(students[0].id);
  const [draft, save] = useState<Registration>({
    name: "",
    grade: requestedClass?.grade ?? classes[0].grade,
    board: boardNames[0],
    preference: preferences[0],
  });
  const [googleKey, linkGoogle] = useState("");
  const [error, showError] = useState("");
  if (profile) return <Navigate replace to={homeFor(profile)} />;
  if (!sign && (index < 0 || (index > 0 && draft.name.trim().length < 2)))
    return <Navigate replace to="/register" />;

  function openStudent(student: Profile) {
    enter(student);
    navigate(homeFor(student), { replace: true });
  }
  function google(key: string) {
    try {
      const existing = signInWithGoogle(key);
      if (existing) return openStudent(existing);
      linkGoogle(key);
      showError("");
      save({ ...draft, name: "" });
      if (sign) navigate("/register", { replace: true });
    } catch {
      showError(
        "We couldn’t open this profile. Check browser storage and try again.",
      );
    }
  }
  function submit(event: FormEvent) {
    event.preventDefault();
    showError("");
    try {
      if (sign) return openStudent(signIn(selected));
      if (draft.name.trim().length < 2) {
        showError("Enter a nickname with at least two characters.");
        return;
      }
      if (index < steps.length - 1)
        return navigate(pathFor(index + 1), { replace: true });
      const student = signUp(draft, googleKey);
      set(student.id + ".preference", draft.preference);
      notice("Your learning space is ready.");
      openStudent(student);
    } catch {
      showError(
        "We couldn’t save this session. Allow browser storage and try again.",
      );
    }
  }

  return (
    <div className="onboarding">
      <header className="wrap nav-wrap">
        <Brand />
        <Link
          replace
          to={sign ? "/register" : "/signin"}
          onClick={() => {
            linkGoogle("");
            showError("");
          }}
        >
          {sign ? "Sign up" : "Sign in"}
        </Link>
      </header>
      <main id="main" className="onboard-grid">
        <aside>
          {hasWorld("scholar") && !hasWorld("explorers") ? (
            <img src={ridge} alt="" width="100%" />
          ) : (
            <Art kind="island" label="LearnPlay learning island" />
          )}
          <h2>Your next discovery awaits.</h2>
        </aside>
        <form className="panel onboard-form" onSubmit={submit}>
          <Link className="back-home" to="/">
            <I n="arrow-left" /> Back to home
          </Link>
          <div className="kicker">
            {sign
              ? "STUDENT LOGIN · " + range.toUpperCase()
              : "GETTING STARTED · STEP " + (index + 1) + " OF " + steps.length}
          </div>
          {!sign && (
            <progress
              value={index + 1}
              max={steps.length}
              aria-label="Signup progress"
            />
          )}
          <h1 aria-live="polite">{sign ? "Welcome back." : headings[index]}</h1>
          {(sign || index === 0) &&
            (googleKey && !sign ? (
              <div className="google-connected">
                <img src="/art/google-g.png" alt="" width={20} height={20} />
                Google account selected
                <button
                  type="button"
                  className="text-button"
                  onClick={() => linkGoogle("")}
                >
                  Disconnect
                </button>
              </div>
            ) : (
              <GoogleAuthButton
                key={sign ? "signin" : "register"}
                signIn={sign}
                onSuccess={google}
              />
            ))}
          {sign ? (
            <>
              <p>Choose a local demo profile to open your class dashboard.</p>
              <label>
                Student profile
                <select value={selected} onChange={(e) => pick(e.target.value)}>
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} · {gradeName(s.grade)} · {s.board}
                    </option>
                  ))}
                </select>
              </label>
            </>
          ) : index === 0 ? (
            <>
              <p>
                {requestedClass &&
                  "Signing up for " + requestedClass.displayName + ". "}
                Use a nickname for this demo. Progress stays in this browser.
              </p>
              <label>
                Student nickname
                <input
                  required
                  autoComplete="off"
                  maxLength={40}
                  placeholder="e.g. Alex"
                  value={draft.name}
                  onChange={(e) => save({ ...draft, name: e.target.value })}
                />
              </label>
            </>
          ) : index === 2 ? (
            <DictSelect
              label="Class level"
              value={gradeName(draft.grade)}
              items={classes.map((c) => c.displayName)}
              change={(label) => {
                const choice = classes.find((c) => c.displayName === label);
                if (choice) save({ ...draft, grade: choice.grade });
              }}
            />
          ) : (
            (index === 1 ? boardNames : preferences).map((option, i) => {
              const field = index === 1 ? "board" : "preference";
              const chosen = option === draft[field];
              return (
                <button
                  type="button"
                  key={option}
                  aria-pressed={chosen}
                  className={"choice " + (chosen ? "selected" : "")}
                  onClick={() => save({ ...draft, [field]: option })}
                >
                  <I n={["book", "lightbulb", "mic", "pencil"][i]} />
                  <span>{option}</span>
                  <I n={chosen ? "check-circle-fill" : "circle"} />
                </button>
              );
            })
          )}
          {error && <p role="alert">{error}</p>}
          <div className="actions">
            {!sign && index > 0 && (
              <button
                type="button"
                className="btn secondary"
                onClick={() => navigate(pathFor(index - 1), { replace: true })}
              >
                Back
              </button>
            )}
            <button type="submit" className="btn">
              {sign
                ? "Sign in"
                : index === steps.length - 1
                  ? Number(draft.grade) >= 6
                    ? "Open my dashboard"
                    : "Enter my village"
                  : "Continue"}{" "}
              <I n="arrow-right" />
            </button>
          </div>
          {sign ? (
            <p>
              New here?{" "}
              <Link replace className="text-button" to="/register">
                Create a student profile
              </Link>
            </p>
          ) : (
            <p>
              Already have a profile?{" "}
              <Link
                replace
                className="text-button"
                to="/signin"
                onClick={() => linkGoogle("")}
              >
                Sign in
              </Link>
            </p>
          )}
        </form>
      </main>
    </div>
  );
}
