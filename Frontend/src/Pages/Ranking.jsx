
import { useEffect, useState } from "react";
import {
  Trophy,
  Medal,
  Crown,
  TrendingUp
} from "lucide-react";

import api from "../Services/api";
import "../css/Ranking.css";

function Ranking() {
  const [scope, setScope] = useState("India");
  const [period, setPeriod] = useState("weekly");

  const [leaderboard, setLeaderboard] =
    useState([]);

  const [yourRank, setYourRank] = useState({
    rank: null,
    xp: 0,
    tests: 0,
    accuracy: 0
  });

  const [loadingRanking, setLoadingRanking] =
    useState(true);

  const [error, setError] = useState("");

  // =========================
  // GET LEADERBOARD
  // =========================

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        setLoadingRanking(true);
        setError("");

        const url =
          `/ranking/leaderboard?scope=${scope}&period=${period}`;

        const response =
          await api.get(url);

        if (response.data.success) {
          setLeaderboard(
            response.data.leaderboard || []
          );

          setYourRank(
            response.data.yourRank || {
              rank: null,
              xp: 0,
              tests: 0,
              accuracy: 0
            }
          );
        }

      } catch (error) {
        console.error(
          "Ranking Fetch Error:",
          error
        );

        setError(
          "Unable to load leaderboard"
        );

        setLeaderboard([]);

      } finally {
        setLoadingRanking(false);
      }
    };

    fetchLeaderboard();

  }, [scope, period]);

  // =========================
  // PERIOD NAME
  // =========================

  const periodName =
    period === "weekly"
      ? "Weekly"
      : period === "monthly"
      ? "Monthly"
      : "All Time";

  return (
    <div className="ranking-page">

      <div className="ranking-container">

        {/* =========================
            HEADER
        ========================= */}

        <div className="ranking-header">

          <div className="ranking-title">

            <div className="ranking-icon">
              <Trophy size={28} />
            </div>

            <div>

              <h1>
                Leaderboard
              </h1>

              <p>
                Compete with other aspirants
                and track your progress.
              </p>

            </div>

          </div>

        </div>


        {/* =========================
            INDIA / STATE
        ========================= */}

        <div className="ranking-scope">

          <button
            className={
              scope === "India"
                ? "active"
                : ""
            }
            onClick={() =>
              setScope("India")
            }
          >
            🇮🇳 India
          </button>

          <button
            className={
              scope === "State"
                ? "active"
                : ""
            }
            onClick={() =>
              setScope("State")
            }
          >
            📍 My State
          </button>

        </div>


        {/* =========================
            PERIOD
        ========================= */}

        <div className="ranking-filters">

          <div className="period-tabs">

            <button
              className={
                period === "weekly"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setPeriod("weekly")
              }
            >
              Weekly
            </button>

            <button
              className={
                period === "monthly"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setPeriod("monthly")
              }
            >
              Monthly
            </button>

            <button
              className={
                period === "all"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setPeriod("all")
              }
            >
              All Time
            </button>

          </div>

        </div>


        {/* =========================
            ERROR
        ========================= */}

        {error && (
          <div className="ranking-error">
            {error}
          </div>
        )}


        {/* =========================
            YOUR RANKING
        ========================= */}

        <div className="your-ranking-card">

          <div className="your-ranking-heading">

            <div>

              <h2>
                Your Ranking
              </h2>

              <p>
                {scope} • {periodName}
              </p>

            </div>

            <TrendingUp size={25} />

          </div>


          <div className="your-rank-grid">

            {/* RANK */}

            <div className="your-rank-item">

              <span>
                {scope === "India"
                  ? "🇮🇳 India Rank"
                  : "📍 State Rank"}
              </span>

              <strong>
                {yourRank.rank
                  ? `#${yourRank.rank}`
                  : "-"}
              </strong>

            </div>


            {/* XP */}

            <div className="your-rank-item">

              <span>
                ⭐ XP
              </span>

              <strong>
                {Number(
                  yourRank.xp || 0
                ).toLocaleString()}
              </strong>

            </div>


            {/* ACCURACY */}

            <div className="your-rank-item">

              <span>
                🎯 Accuracy
              </span>

              <strong>
                {yourRank.accuracy || 0}%
              </strong>

            </div>


            {/* TESTS */}

            <div className="your-rank-item">

              <span>
                📝 Tests
              </span>

              <strong>
                {yourRank.tests || 0}
              </strong>

            </div>

          </div>

        </div>


        {/* =========================
            LEADERBOARD
        ========================= */}

        <div className="leaderboard-card">

          <div className="leaderboard-heading">

            <div>

              <h2>
                {scope} Leaderboard
              </h2>

              <p>
                {periodName} ranking
              </p>

            </div>

          </div>


          {/* =========================
              TABLE HEADER
          ========================= */}

          <div className="leaderboard-table-header">

            <span>
              Rank
            </span>

            <span>
              User
            </span>

            <span>
              XP
            </span>

            {/* <span>
              Accuracy
            </span>

            <span>
              Tests
            </span> */}

          </div>


          {/* =========================
              LOADING
          ========================= */}

          {loadingRanking ? (

            <div className="ranking-loading">
              Loading leaderboard...
            </div>

          ) : leaderboard.length === 0 ? (

            <div className="ranking-empty">

              <Trophy size={40} />

              <h3>
                No ranking data yet
              </h3>

              <p>
                Complete some tests to
                appear on the leaderboard.
              </p>

            </div>

          ) : (

            <div className="leaderboard-list">

              {leaderboard.map(
                (user) => (

                  <div
                    className={`leaderboard-row ${
                      user.rank <= 3
                        ? "top-rank"
                        : ""
                    }`}
                    key={user.userId}
                  >

                    {/* RANK */}

                    <div className="rank-number">

                      {user.rank === 1 ? (

                        <Crown size={22} />

                      ) : user.rank === 2 ||
                        user.rank === 3 ? (

                        <Medal size={21} />

                      ) : (

                        user.rank

                      )}

                    </div>


                    {/* USER */}

                    <div className="user-info">

                      {/* <div className="user-avatar">

                        {user.name
                          ?.charAt(0)
                          ?.toUpperCase()}

                      </div> */}

                      <span>
                        {user.name}
                      </span>

                    </div>


                    {/* XP */}

                    <div className="xp-value">

                      {Number(
                        user.xp || 0
                      ).toLocaleString()}

                    </div>


                    {/* ACCURACY */}

                    {/* <div className="accuracy-value">

                      {user.accuracy || 0}%

                    </div> */}


                    {/* TESTS */}

                    {/* <div className="tests-value">

                      {user.tests || 0}

                    </div> */}

                  </div>

                )
              )}

            </div>

          )}

        </div>

      </div>

    </div>
  );
}

export default Ranking;

