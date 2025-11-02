import { useState } from "react";
import { Check } from "lucide-react";
import { Milestone } from "../data/mockData";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";

interface ProgressMilestonesProps {
  milestones: Milestone[];
  overallProgress: number;
}

export function ProgressMilestones({ milestones, overallProgress }: ProgressMilestonesProps) {
  const [selectedMilestone, setSelectedMilestone] = useState<Milestone | null>(null);

  return (
    <>
      <div className="w-full bg-white border-b px-4 py-4">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm">Recovery Progress</span>
          <span className="text-sm text-gray-600">{overallProgress}%</span>
        </div>
        
        {/* Progress Bar with Milestone Markers */}
        <div className="relative">
          {/* Background bar */}
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            {/* Progress fill */}
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
          
          {/* Milestone markers */}
          <div className="absolute inset-0 flex justify-between items-center">
            {milestones.map((milestone, index) => {
              const position = (index / (milestones.length - 1)) * 100;
              const isCompleted = milestone.progress === 100;
              const isActive = overallProgress >= position;
              
              return (
                <button
                  key={milestone.id}
                  onClick={() => setSelectedMilestone(milestone)}
                  className="relative group"
                  style={{ 
                    position: 'absolute',
                    left: `${position}%`,
                    transform: 'translateX(-50%)'
                  }}
                >
                  {/* Marker dot */}
                  <div
                    className={`w-4 h-4 rounded-full border-2 transition-all ${
                      isCompleted
                        ? "bg-green-500 border-green-600"
                        : isActive
                        ? "bg-blue-500 border-blue-600"
                        : "bg-white border-gray-300"
                    }`}
                  >
                    {isCompleted && (
                      <Check className="w-3 h-3 text-white absolute inset-0 m-auto" strokeWidth={3} />
                    )}
                  </div>
                  
                  {/* Tooltip on hover */}
                  <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
                    <div className="bg-gray-900 text-white text-xs px-2 py-1 rounded">
                      {milestone.title}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Milestone Detail Dialog */}
      <Dialog open={!!selectedMilestone} onOpenChange={(open) => !open && setSelectedMilestone(null)}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>{selectedMilestone?.title}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <p className="text-sm text-gray-600">
              {selectedMilestone?.description}
            </p>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Progress</span>
                <span className="text-sm">{selectedMilestone?.progress}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                  style={{ width: `${selectedMilestone?.progress}%` }}
                />
              </div>
            </div>
            {selectedMilestone?.progress === 100 && (
              <div className="flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg">
                <Check className="w-5 h-5" />
                <span className="text-sm">Milestone Completed!</span>
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
