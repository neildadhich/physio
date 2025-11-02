import { useState, type KeyboardEvent } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Users, Mail, Plus, CheckCircle2, ChevronLeft } from "lucide-react";
import { designTokens, surfaces } from "../styles/designLanguage";

interface AccountabilityPartnerProps {
  partners: string[];
  onAddPartner: (email: string) => Promise<void>;
  onRemovePartner: (email: string) => void;
  isAdding: boolean;
  showConfirmation: boolean;
  confirmationEmail?: string | null;
  onCloseConfirmation: () => void;
  onBack?: () => void;
}

export function AccountabilityPartner({
  partners,
  onAddPartner,
  onRemovePartner,
  isAdding,
  showConfirmation,
  confirmationEmail,
  onCloseConfirmation,
  onBack,
}: AccountabilityPartnerProps) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const formatEmail = (value: string) => value.trim().toLowerCase();

  const handleAddPartner = async () => {
    const formattedEmail = formatEmail(email);

    if (!formattedEmail) {
      setError("Please enter an email address");
      return;
    }

    if (!emailPattern.test(formattedEmail)) {
      setError("That doesn’t look like a valid email");
      return;
    }

    if (partners.some((partner) => partner.toLowerCase() === formattedEmail)) {
      setError("This partner is already on your list");
      return;
    }

    setError(null);

    try {
      await onAddPartner(formattedEmail);
      setEmail("");
    } catch (error) {
      setError("Something went wrong. Please try again.");
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleAddPartner();
    }
  };

  const hasPartners = partners.length > 0;
  return (
    <div
      className="px-6 pt-6 pb-16 space-y-10 sm:space-y-12"
      style={{ background: designTokens.palette.canvasAlt }}
    >
      {onBack && (
        <Button
          variant="ghost"
          size="sm"
          onClick={onBack}
          className="gap-2 px-0 text-slate-600 hover:text-slate-800"
        >
          <ChevronLeft className="h-4 w-4" />
          Back to home
        </Button>
      )}

      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-indigo-900">Support Partner</h1>
        <p className="text-sm text-slate-600">
          Keep a trusted partner in the loop so they can cheer you on while you recover.
        </p>
      </div>

      <Card
        className="space-y-5 rounded-3xl border border-white/70"
        style={{
          background: surfaces.whiteCard.background,
          borderRadius: surfaces.whiteCard.radius,
          boxShadow: surfaces.whiteCard.shadow,
          padding: surfaces.whiteCard.padding,
        }}
      >
        <div className="space-y-1">
          <h2 className="text-base font-semibold text-slate-900">Invite a support partner</h2>
          <p className="text-sm text-slate-500">Send them your weekly summary so they can cheer you on.</p>
        </div>

        <div className="space-y-3">
          <div>
            <Label htmlFor="partner-email" className="text-xs font-medium uppercase tracking-wide text-slate-500">
              Email address
            </Label>
            <div className="mt-3 flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-100 bg-blue-50/80 text-blue-600 shadow-sm shadow-blue-500/10">
                <Mail className="h-4 w-4" />
              </span>
              <Input
                id="partner-email"
                type="email"
                placeholder="partner@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                onKeyDown={handleKeyDown}
                className="h-11 flex-1 rounded-2xl border border-slate-200 bg-slate-50/80 px-4 text-slate-700 placeholder:text-slate-400 focus:border-blue-300 focus:ring-2 focus:ring-blue-200"
              />
            </div>
            {error && <p className="mt-2 text-xs font-medium text-red-600">{error}</p>}
          </div>

          <Button
            onClick={handleAddPartner}
            disabled={!email.trim() || isAdding}
            className="w-full text-white"
            size="lg"
            style={{
              background: designTokens.button.primary.background,
              height: designTokens.button.pillHeight,
              borderRadius: designTokens.button.pillRadius,
            }}
          >
            {isAdding ? (
              "Sending invite..."
            ) : (
              <>
                <Plus className="h-4 w-4" />
                Send invite
              </>
            )}
          </Button>

          <p className="text-xs text-slate-500">You can remove them any time.</p>
        </div>
      </Card>

      {hasPartners && (
        <Card
          className="space-y-3 rounded-3xl border border-white/70"
          style={{
            background: surfaces.whiteCard.background,
            borderRadius: surfaces.whiteCard.radius,
            boxShadow: surfaces.whiteCard.shadow,
            padding: surfaces.whiteCard.padding,
          }}
        >
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-slate-900">Current partners</h3>
            <span className="text-xs text-slate-500">{partners.length} active</span>
          </div>
          <div className="space-y-3">
            {partners.map((partnerEmail) => (
              <div
                key={partnerEmail}
                className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100">
                    <Users className="h-4 w-4 text-slate-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">{partnerEmail}</p>
                    <p className="text-xs text-slate-500">Weekly recap • Milestone boosts</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemovePartner(partnerEmail)}
                  className="text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  Remove
                </Button>
              </div>
            ))}
          </div>
        </Card>
      )}

      <Card
        className="space-y-4 rounded-3xl border border-white/70"
        style={{
          background: surfaces.whiteCard.background,
          borderRadius: surfaces.whiteCard.radius,
          boxShadow: surfaces.whiteCard.shadow,
          padding: surfaces.whiteCard.padding,
        }}
      >
        <h3 className="text-sm font-semibold text-slate-900">Weekly summary preview</h3>
        <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
          “This week: recovery score up 5 points. Highlight – completed all stability drills with no swelling.
          Next focus: add light single-leg balance holds. Keep cheering them on for the Tuesday session!”
        </p>
        <h3 className="text-sm font-semibold text-slate-900">What partners receive</h3>
        <p className="text-sm text-slate-500">They get one tidy summary each week.</p>
        <ul className="space-y-2 text-sm text-slate-600">
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 text-slate-500" />
            Recovery score + milestone wins
          </li>
          <li className="flex items-start gap-2">
            <CheckCircle2 className="mt-0.5 h-4 w-4 text-slate-500" />
            A nudge on what’s next
          </li>
        </ul>
      </Card>

      {showConfirmation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6">
          <Card className="w-full max-w-sm space-y-4 border border-slate-200 bg-white p-6 text-center shadow-sm">
            <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900">Invite sent</h3>
            <p className="text-sm text-slate-600">
              {confirmationEmail
                ? `We’ll start sharing progress updates with ${confirmationEmail}.`
                : "Your accountability partner will now receive your weekly reports."}
            </p>
            <Button onClick={onCloseConfirmation} className="w-full bg-slate-900 text-white hover:bg-slate-800">
              Got it
            </Button>
          </Card>
        </div>
      )}
    </div>
  );
}
