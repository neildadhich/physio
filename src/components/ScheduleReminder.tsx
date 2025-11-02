import React, { useMemo, useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Calendar } from "lucide-react";
import { designTokens, surfaces } from "../styles/designLanguage";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

const formatTime = (value: string): string => {
  if (!value) return "";
  const [hourRaw, minute] = value.split(":");
  const hour = Number(hourRaw);
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  return `${displayHour}:${minute} ${period}`;
};

export function ScheduleReminder() {
  const [selectedDay, setSelectedDay] = useState<typeof DAYS[number]>("Mon");
  const [timeValue, setTimeValue] = useState<string>("10:00");
  const [confirmation, setConfirmation] = useState<string | null>(null);

  const upcomingCopy = useMemo(() => {
    return `${selectedDay} • ${formatTime(timeValue)}`;
  }, [selectedDay, timeValue]);

  const handleSave = () => {
    setConfirmation(`We’ll call you every ${selectedDay} at ${formatTime(timeValue)}.`);
  };

  return (
    <div
      className="px-6 pt-6 pb-16 space-y-8"
      style={{ background: designTokens.palette.canvasAlt }}
    >
      <Card
        className="text-white border-none shadow-none"
        style={{
          background: surfaces.gradientCard.background,
          borderRadius: surfaces.gradientCard.radius,
          boxShadow: surfaces.gradientCard.shadow,
          padding: "28px",
        }}
      >
        <div className="space-y-2">
          <p className="text-sm font-medium uppercase tracking-[0.18em] text-white/70"
          style={{ fontSize: '24px', lineHeight: '1.5' }}
          >
            Keep momentum ⚡
          </p>
          <h1 className="text-[30px] font-semibold leading-[36px]"
          style={{lineHeight: '1.3' }}>
            Schedule a check-in call
          </h1>
          <p className="text-base text-white/85" style={{marginBottom: '-18px', marginTop: '10px', lineHeight: '1.2' }}>
            Pick a day and time for RecoverAI to nudge you before physio.
          </p>
        </div>
      </Card>

      <Card
        className="space-y-5 border-none"
        style={{
          background: surfaces.whiteCard.background,
          borderRadius: surfaces.whiteCard.radius,
          boxShadow: surfaces.whiteCard.shadow,
          padding: surfaces.whiteCard.padding,
        }}
      >
        <div className="flex items-center gap-3">
          <div
            className="flex items-center justify-center"
            style={{
              width: surfaces.iconTile.size,
              height: surfaces.iconTile.size,
              borderRadius: surfaces.iconTile.borderRadius,
              background: surfaces.iconTile.background,
            }}
          >
            <Calendar className="h-6 w-6" color={designTokens.palette.primarySolid} strokeWidth={2} />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-slate-900">Your weekly reminder</h2>
            <p className="text-sm text-slate-500">Choose the moment we call to line you up for physio.</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-slate-600">Day</p>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-7">
              {DAYS.map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  className={`flex h-11 w-full items-center justify-center rounded-full border px-4 text-sm font-medium transition-colors ${
                    selectedDay === day
                      ? "border-transparent text-white"
                      : "border-slate-200 text-slate-600"
                  }`}
                  style={
                    selectedDay === day
                      ? {
                          background: designTokens.button.primary.background,
                        }
                      : { background: designTokens.palette.canvas }
                  }
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-slate-600">Time of day</p>
            <input
              type="time"
              value={timeValue}
              onChange={(event) => setTimeValue(event.target.value)}
              className="h-12 w-full rounded-full border border-slate-200 bg-white px-4 text-base text-slate-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
            />
            <p className="text-xs text-slate-500">Choose the call time that suits your routine.</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
            Next call • {upcomingCopy}
          </div>
          <Button
            onClick={handleSave}
            className="w-full text-white"
            style={{
              background: designTokens.button.primary.background,
              height: designTokens.button.pillHeight,
              borderRadius: designTokens.button.pillRadius,
            }}
          >
            Confirm call schedule
          </Button>
          {confirmation && (
            <div className="rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-600">
              {confirmation}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

