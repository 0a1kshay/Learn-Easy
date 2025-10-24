import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { useLessonsStore, useUserStore } from '../store';
import { Card, Button, ProgressBar, LevelBadge } from '../components/UI';
import { PageContainer } from '../components/Layout';
import { ChevronLeft, Play, Lock, CheckCircle, Clock, Trophy } from 'lucide-react';

/**
 * Course Detail Page - Shows all lessons in a course
 */
export const CourseDetail = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const courses = useLessonsStore((state) => state.courses);
  const user = useUserStore((state) => state.user);
  const setCurrentLesson = useLessonsStore((state) => state.setCurrentLesson);

  const course = courses.find((c) => c.id === courseId);

  if (!course) {
    return (
      <PageContainer>
        <div className="text-center py-20">
          <h1 className="text-4xl font-bold mb-4">Course Not Found</h1>
          <Button onClick={() => navigate('/dashboard')}>Return to Dashboard</Button>
        </div>
      </PageContainer>
    );
  }

  const handleStartLesson = (lesson) => {
    setCurrentLesson(lesson);
    navigate(`/lessons/${lesson.id}`, { state: { courseId: course.id, lesson } });
  };

  const isLessonUnlocked = (lessonId) => {
    return course.unlockedLessons?.includes(lessonId);
  };

  const isLessonCompleted = (lessonId) => {
    return user.completedLessonIds?.includes(lessonId);
  };

  return (
    <PageContainer>
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={() => navigate('/dashboard')}
          className="mb-6"
          icon={ChevronLeft}
        >
          Back to Dashboard
        </Button>

        {/* Course Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`bg-gradient-to-br ${course.color} rounded-3xl p-8 mb-8 relative overflow-hidden`}
        >
          <div className="relative z-10">
            <div className="flex items-start gap-6 mb-6">
              <div className="text-7xl">{course.icon}</div>
              <div className="flex-1">
                <h1 className="text-5xl font-bold mb-3">{course.title}</h1>
                <p className="text-xl text-white/90 mb-4">{course.description}</p>
                <div className="flex gap-4 flex-wrap">
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <Clock size={16} />
                    <span className="text-sm font-medium">{course.estimatedTime}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <Trophy size={16} />
                    <span className="text-sm font-medium">{course.difficulty}</span>
                  </div>
                  <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
                    <span className="text-sm font-medium">+{course.xpReward} XP on completion</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-white font-semibold">
                  {course.completedLessons} / {course.totalLessons} Lessons Complete
                </span>
                <span className="text-white font-bold text-lg">{course.progress}%</span>
              </div>
              <ProgressBar progress={course.progress} color="white" showPercentage={false} />
            </div>
          </div>

          {/* Background Decoration */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
        </motion.div>

        {/* Lessons List */}
        <div className="space-y-4">
          <h2 className="text-3xl font-bold mb-6">Course Lessons</h2>
          {course.lessons.map((lesson, index) => {
            const unlocked = isLessonUnlocked(lesson.id);
            const completed = isLessonCompleted(lesson.id);
            const isChallenge = lesson.type === 'challenge';

            return (
              <motion.div
                key={lesson.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card
                  hover={unlocked}
                  glow={unlocked && !completed}
                  className={`
                    relative overflow-hidden transition-all
                    ${!unlocked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                    ${completed ? 'border-2 border-green-500/50 bg-green-900/10' : ''}
                    ${isChallenge ? 'border-2 border-purple-500/50 bg-purple-900/10' : ''}
                  `}
                  onClick={() => unlocked && handleStartLesson(lesson)}
                >
                  <div className="flex items-center gap-6">
                    {/* Lesson Number/Status */}
                    <div className="flex-shrink-0">
                      {completed ? (
                        <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center">
                          <CheckCircle className="text-green-400" size={32} />
                        </div>
                      ) : !unlocked ? (
                        <div className="w-16 h-16 rounded-full bg-gray-700/50 flex items-center justify-center">
                          <Lock className="text-gray-500" size={32} />
                        </div>
                      ) : (
                        <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${course.color} flex items-center justify-center text-2xl font-bold`}>
                          {index + 1}
                        </div>
                      )}
                    </div>

                    {/* Lesson Info */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-semibold">{lesson.title}</h3>
                        {isChallenge && (
                          <span className="px-2 py-1 bg-purple-500/20 text-purple-400 text-xs font-bold rounded-full">
                            CHALLENGE
                          </span>
                        )}
                        {completed && (
                          <span className="px-2 py-1 bg-green-500/20 text-green-400 text-xs font-bold rounded-full">
                            COMPLETED
                          </span>
                        )}
                      </div>
                      <p className="text-gray-400 text-sm mb-3">{lesson.description}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="flex items-center gap-1 text-yellow-400 font-semibold">
                          <Trophy size={14} />
                          +{lesson.xp} XP
                        </span>
                        {lesson.instructions && (
                          <span className="text-gray-500">{lesson.objectives?.length || 0} objectives</span>
                        )}
                      </div>
                    </div>

                    {/* Action Button */}
                    {unlocked && (
                      <Button
                        size="md"
                        variant={completed ? 'ghost' : 'primary'}
                        icon={completed ? CheckCircle : Play}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleStartLesson(lesson);
                        }}
                      >
                        {completed ? 'Review' : 'Start'}
                      </Button>
                    )}
                  </div>

                  {/* Locked Overlay */}
                  {!unlocked && (
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center">
                      <div className="text-center">
                        <Lock className="text-gray-400 mx-auto mb-2" size={32} />
                        <p className="text-gray-400 font-semibold">Complete previous lessons to unlock</p>
                      </div>
                    </div>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Course Completion Reward */}
        {course.progress === 100 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-8"
          >
            <Card className="bg-gradient-to-br from-yellow-900/30 to-orange-900/30 border-2 border-yellow-500/50">
              <div className="flex items-center gap-6">
                <div className="text-6xl">🎉</div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">Course Completed!</h3>
                  <p className="text-gray-300 mb-3">
                    Congratulations! You've mastered {course.title}. Your badge has been unlocked!
                  </p>
                  <Button onClick={() => navigate('/achievements')}>
                    View Your Badge
                  </Button>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </div>
    </PageContainer>
  );
};
