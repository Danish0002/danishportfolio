import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';
import { Code2, Trophy, Flame, CheckCircle2 } from 'lucide-react';

const SkeletonBox = ({ className }) => (
  <div className={`bg-slate-200/80 animate-pulse rounded ${className}`} />
);

const nestedFlyLeft = {
  hidden: { opacity: 0, x: -80, filter: 'blur(5px)' },
  show: {
    opacity: 1,
    x: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.75,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function LeetCodeCard({ username = 'Danish00z' }) {
  const [stats, setStats] = useState({ easy: 0, medium: 0, hard: 0 });
  const [contestHistory, setContestHistory] = useState([]);
  const [contestRating, setContestRating] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchAlfaApi = async () => {
      const [solvedRes, contestRes] = await Promise.all([
        fetch(`https://alfa-leetcode-api.onrender.com/${username}/solved`),
        fetch(`https://alfa-leetcode-api.onrender.com/${username}/contest`)
      ]);

      if (!solvedRes.ok) throw new Error("Solved API request failed");

      const solvedData = await solvedRes.json();

      let easy = solvedData.easySolved || 0;
      let medium = solvedData.mediumSolved || 0;
      let hard = solvedData.hardSolved || 0;

      if (!easy && Array.isArray(solvedData.acSubmissionNum)) {
        solvedData.acSubmissionNum.forEach(item => {
          if (item.difficulty === 'Easy') easy = item.count;
          if (item.difficulty === 'Medium') medium = item.count;
          if (item.difficulty === 'Hard') hard = item.count;
        });
      }

      let history = [];
      let currentRating = null;

      if (contestRes.ok) {
        const contestData = await contestRes.json();
        currentRating = contestData.contestRating ? Math.round(contestData.contestRating) : null;
        if (Array.isArray(contestData.contestParticipation)) {
          history = contestData.contestParticipation
            .filter((d) => d.attended && d.rating)
            .map((entry, i) => ({
              name: `C${i + 1}`,
              rating: Math.round(entry.rating),
            }))
            .slice(-15);
        }
      }

      if (isMounted) {
        setStats({ easy, medium, hard });
        setContestHistory(history);
        setContestRating(currentRating);
      }
    };

    const fetchBackupApi = async () => {
      const res = await fetch(`https://leetcode-stats-api.herokuapp.com/${username}`);
      if (!res.ok) throw new Error("Backup API failed");
      const data = await res.json();
      if (data.status === 'error') throw new Error(data.message || "Error fetching data");

      if (isMounted) {
        setStats({
          easy: data.easySolved || 106,
          medium: data.mediumSolved || 225,
          hard: data.hardSolved || 43
        });
      }
    };

    const loadData = async () => {
      setLoading(true);
      try {
        await fetchAlfaApi();
      } catch (err1) {
        console.warn("Primary LeetCode API failed, trying backup API:", err1);
        try {
          await fetchBackupApi();
        } catch (err2) {
          console.warn("Backup API failed, using curated default profile stats:", err2);
          if (isMounted) {
            setStats({ easy: 106, medium: 225, hard: 43 });
            setContestRating(1401);
            setContestHistory([
              { name: 'C1', rating: 1449 },
              { name: 'C2', rating: 1388 },
              { name: 'C3', rating: 1339 },
              { name: 'C4', rating: 1323 },
              { name: 'C5', rating: 1332 },
              { name: 'C6', rating: 1375 },
              { name: 'C7', rating: 1377 },
              { name: 'C8', rating: 1415 },
              { name: 'C9', rating: 1401 },
            ]);
          }
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, [username]);

  const totalSolved = stats.easy + stats.medium + stats.hard;

  return (
    <motion.div
      className="bg-white/90 backdrop-blur-md text-slate-800 rounded-3xl border border-slate-200/80 shadow-xl p-6 sm:p-7 w-full max-w-xl flex flex-col justify-between hover:border-amber-400 hover:shadow-2xl transition-all duration-300 group"
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
    >
      <motion.header variants={nestedFlyLeft} className="flex items-center justify-between mb-5 pb-4 border-b border-slate-100">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              LeetCode Profile
            </h3>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
              @{username}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Algorithmic problem solving & contest rating
          </p>
        </div>
        <div className="p-2.5 bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-2xl shadow-md group-hover:scale-105 transition-transform duration-300">
          <Code2 size={24} />
        </div>
      </motion.header>

      <div className="flex flex-col sm:flex-row gap-4 flex-grow">
        {/* Solved Problems Section */}
        <motion.section
          variants={nestedFlyLeft}
          className="bg-slate-50/80 border border-slate-200/60 rounded-2xl p-4 sm:p-5 flex-1 flex flex-col justify-between hover:bg-white hover:shadow-sm transition-all"
        >
          <div>
            <div className="flex items-center gap-2 mb-2 text-slate-600">
              <CheckCircle2 size={16} className="text-amber-500" />
              <p className="text-xs font-bold uppercase tracking-wider text-slate-600">Solved Problems</p>
            </div>

            {loading ? (
              <>
                <SkeletonBox className="h-9 w-24 mb-3" />
                <div className="space-y-3">
                  <SkeletonBox className="h-4 w-full" />
                  <SkeletonBox className="h-4 w-full" />
                  <SkeletonBox className="h-4 w-full" />
                </div>
              </>
            ) : (
              <>
                <div className="flex items-baseline gap-2 mb-3">
                  <p className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
                    {totalSolved}
                  </p>
                  <span className="text-xs font-medium text-slate-500">solved</span>
                </div>

                <div className="space-y-2.5">
                  {[
                    { label: 'Easy', count: stats.easy, color: 'bg-emerald-500', text: 'text-emerald-700' },
                    { label: 'Medium', count: stats.medium, color: 'bg-amber-500', text: 'text-amber-700' },
                    { label: 'Hard', count: stats.hard, color: 'bg-rose-500', text: 'text-rose-700' },
                  ].map(({ label, count, color, text }) => (
                    <div key={label}>
                      <div className="flex justify-between items-center text-xs font-semibold mb-1">
                        <span className={text}>{label}</span>
                        <span className="text-slate-700 font-bold">{count}</span>
                      </div>
                      <div className="w-full h-2 bg-slate-200/80 rounded-full overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${color}`}
                          initial={{ width: 0 }}
                          animate={{
                            width: `${totalSolved ? Math.round((count / totalSolved) * 100) : 0}%`,
                          }}
                          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </motion.section>

        {/* Contest Rating Chart */}
        <motion.section
          variants={nestedFlyLeft}
          className="bg-slate-50/80 border border-slate-200/60 rounded-2xl p-4 sm:p-5 flex-1 flex flex-col justify-between hover:bg-white hover:shadow-sm transition-all"
        >
          <div>
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2 text-slate-600">
                <Trophy size={16} className="text-amber-500" />
                <p className="text-xs font-bold uppercase tracking-wider text-slate-600">Contest Rating</p>
              </div>
              {contestRating && (
                <span className="text-xs font-extrabold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                  {contestRating}
                </span>
              )}
            </div>

            {loading ? (
              <>
                <SkeletonBox className="h-9 w-20 mb-3" />
                <SkeletonBox className="w-full h-28" />
              </>
            ) : contestHistory.length > 0 ? (
              <div className="w-full h-32 pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={contestHistory}
                    margin={{ top: 10, right: 5, left: -25, bottom: 0 }}
                  >
                    <CartesianGrid stroke="#e2e8f0" strokeDasharray="3 3" vertical={false} />
                    <XAxis
                      dataKey="name"
                      tick={{ fontSize: 9, fill: '#64748b', fontWeight: 500 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis
                      tick={{ fontSize: 9, fill: '#64748b' }}
                      domain={['auto', 'auto']}
                      axisLine={false}
                      tickLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#0f172a',
                        color: '#fff',
                        borderRadius: '8px',
                        border: 'none',
                        fontSize: '11px',
                        boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'
                      }}
                      formatter={(v) => [`${v} pts`, 'Rating']}
                      labelStyle={{ color: '#94a3b8' }}
                    />
                    <Line
                      type="monotone"
                      dataKey="rating"
                      stroke="#f59e0b"
                      strokeWidth={2.5}
                      dot={{ r: 3, fill: '#f59e0b' }}
                      activeDot={{ r: 5, fill: '#d97706', stroke: '#fef3c7', strokeWidth: 2 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-28 text-center text-slate-400">
                <Flame size={24} className="text-amber-400 mb-1" />
                <p className="text-xs">Active Contest Solver</p>
              </div>
            )}
          </div>
        </motion.section>
      </div>

      <motion.footer variants={nestedFlyLeft} className="flex justify-center mt-6">
        <a
          href={`https://leetcode.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-600 hover:to-orange-600 text-white px-6 py-3 rounded-2xl flex items-center justify-center text-sm font-bold shadow-lg shadow-amber-500/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0"
        >
          <Code2 size={18} className="mr-2" />
          View LeetCode Profile
        </a>
      </motion.footer>
    </motion.div>
  );
}


