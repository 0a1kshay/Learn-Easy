import { useState, useCallback } from 'react';
import { useUserStore, useLessonsStore, useAchievementsStore } from '../store';
import { toast } from 'react-hot-toast';
import confetti from 'canvas-confetti';

/**
 * Custom hook for handling lesson completion with animations and notifications
 */
export const useLessonCompletion = () => {
  const [showLevelUpModal, setShowLevelUpModal] = useState(false);
  const [showBadgeModal, setShowBadgeModal] = useState(false);
  const [newBadge, setNewBadge] = useState(null);
  const [oldLevel, setOldLevel] = useState(null);
  const [newLevel, setNewLevel] = useState(null);

  const user = useUserStore(state => state.user);
  const completeLesson = useLessonsStore(state => state.completeLesson);
  const recentAchievements = useAchievementsStore(state => state.recentAchievements);

  const triggerConfetti = useCallback(() => {
    const count = 200;
    const defaults = {
      origin: { y: 0.7 }
    };

    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
        spread: 26,
        startVelocity: 55,
      });
    }

    fire(0.25, {
      spread: 26,
      startVelocity: 55,
    });

    fire(0.2, {
      spread: 60,
    });

    fire(0.35, {
      spread: 100,
      decay: 0.91,
      scalar: 0.8
    });

    fire(0.1, {
      spread: 120,
      startVelocity: 25,
      decay: 0.92,
      scalar: 1.2
    });

    fire(0.1, {
      spread: 120,
      startVelocity: 45,
    });
  }, []);

  const handleLessonComplete = useCallback((courseId, lessonId, lessonTitle, xpReward) => {
    const currentLevel = user.level;
    const currentXP = user.xp;
    
    // Track achievements before completion
    const achievementsBefore = recentAchievements.length;

    // Complete the lesson (this triggers XP gain, level check, achievement check)
    completeLesson(courseId, lessonId);

    // Get updated state
    const newUserLevel = useUserStore.getState().user.level;
    const newAchievements = useAchievementsStore.getState().recentAchievements;

    // Show lesson completion toast
    toast.success(
      <div className="flex flex-col">
        <span className="font-bold">✅ Lesson Complete!</span>
        <span className="text-sm">{lessonTitle}</span>
        <span className="text-xs text-green-400">+{xpReward} XP</span>
      </div>,
      {
        duration: 3000,
        position: 'top-right',
        style: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
        }
      }
    );

    // Check for level up
    if (newUserLevel > currentLevel) {
      setOldLevel(currentLevel);
      setNewLevel(newUserLevel);
      setShowLevelUpModal(true);
      triggerConfetti();
      
      toast.success(
        <div className="flex flex-col">
          <span className="font-bold">🎉 LEVEL UP!</span>
          <span className="text-sm">Level {newUserLevel} Reached!</span>
        </div>,
        {
          duration: 5000,
          position: 'top-center',
          style: {
            background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
            color: 'white',
            fontSize: '1.1rem'
          }
        }
      );
    }

    // Check for new badges
    if (newAchievements.length > achievementsBefore) {
      const latestBadge = newAchievements[0];
      setNewBadge(latestBadge);
      setShowBadgeModal(true);
      triggerConfetti();

      toast.success(
        <div className="flex flex-col">
          <span className="font-bold">🏆 Badge Unlocked!</span>
          <span className="text-sm">{latestBadge.name}</span>
          <span className="text-xs text-yellow-300">+{latestBadge.xpReward} XP</span>
        </div>,
        {
          duration: 5000,
          position: 'top-right',
          style: {
            background: 'linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%)',
            color: '#2d3436',
          }
        }
      );
    }

    // Small confetti for regular completion
    if (newUserLevel === currentLevel && newAchievements.length === achievementsBefore) {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 }
      });
    }
  }, [user.level, user.xp, recentAchievements.length, completeLesson, triggerConfetti]);

  const closeLevelUpModal = useCallback(() => {
    setShowLevelUpModal(false);
    setOldLevel(null);
    setNewLevel(null);
  }, []);

  const closeBadgeModal = useCallback(() => {
    setShowBadgeModal(false);
    setNewBadge(null);
  }, []);

  return {
    handleLessonComplete,
    showLevelUpModal,
    showBadgeModal,
    newBadge,
    oldLevel,
    newLevel,
    closeLevelUpModal,
    closeBadgeModal,
  };
};
