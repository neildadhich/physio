import { useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Pencil, Save, X, Sparkles, TrendingUp, Clock } from "lucide-react";
import { FeelingData } from "../data/mockData";

interface AISummaryProps {
  exerciseName: string;
  feelingData: FeelingData;
  onUpdateFeeling: (data: FeelingData) => void;
  onContinue: () => void;
}

export function AISummary({ exerciseName, feelingData, onUpdateFeeling, onContinue }: AISummaryProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState(feelingData);

  const handleSave = () => {
    onUpdateFeeling(editedData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedData(feelingData);
    setIsEditing(false);
  };

  const handleContinue = () => {
    if (isEditing) {
      handleSave();
    }
    onContinue();
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-end sm:items-center justify-center p-0 sm:p-4 z-50 animate-in fade-in duration-200">
      <Card className="max-w-md w-full bg-white rounded-t-3xl sm:rounded-2xl max-h-[85vh] overflow-y-auto animate-in slide-in-from-bottom-4 sm:slide-in-from-bottom-0 duration-300">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-br from-purple-500 to-blue-500 text-white px-6 pt-6 pb-5 rounded-t-3xl sm:rounded-t-2xl">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-white text-lg">AI Progress Summary</h2>
              <p className="text-xs text-blue-100">{exerciseName}</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-4">
          {/* 2 Weeks Ago */}
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="w-4 h-4 text-amber-600" />
              <h3 className="text-sm text-amber-900">Two Weeks Ago</h3>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">{feelingData.twoWeeksAgo}</p>
          </div>

          {/* Current Feeling - Editable */}
          <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-4">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm text-blue-900">How You Feel Now</h3>
              </div>
              {!isEditing && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsEditing(true)}
                  className="h-7 gap-1 text-xs -mt-1"
                >
                  <Pencil className="w-3 h-3" />
                  Edit
                </Button>
              )}
            </div>
            {isEditing ? (
              <Textarea
                value={editedData.current}
                onChange={(e) =>
                  setEditedData({ ...editedData, current: e.target.value })
                }
                className="min-h-24 text-sm resize-none"
                placeholder="Describe how you feel after this exercise..."
              />
            ) : (
              <p className="text-sm text-gray-700 leading-relaxed">{feelingData.current}</p>
            )}
          </div>

          {/* 2 Weeks Projection */}
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-green-600" />
              <h3 className="text-sm text-green-900">In Two Weeks</h3>
            </div>
            <p className="text-sm text-gray-700 leading-relaxed">{feelingData.threeWeeksProjection}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="px-6 pb-6 pt-2">
          {isEditing ? (
            <div className="flex gap-3">
              <Button onClick={handleSave} className="flex-1 gap-2">
                <Save className="w-4 h-4" />
                Save
              </Button>
              <Button onClick={handleCancel} variant="outline" className="flex-1 gap-2">
                <X className="w-4 h-4" />
                Cancel
              </Button>
            </div>
          ) : (
            <Button onClick={handleContinue} className="w-full" size="lg">
              Continue
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
