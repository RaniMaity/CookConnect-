"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const chartData = [
  { month: "Jan", users: 1800 },
  { month: "Feb", users: 2200 },
  { month: "Mar", users: 2600 },
  { month: "Apr", users: 3100 },
  { month: "May", users: 3900 },
  { month: "Jun", users: 4700 },
  { month: "Jul", users: 5200 },
  { month: "Aug", users: 6100 },
  { month: "Sep", users: 6800 },
  { month: "Oct", users: 7600 },
  { month: "Nov", users: 8200 },
  { month: "Dec", users: 8900 },
];

const PlatformGrowth = () => {
  return (
    <section className="rounded-2xl border border-border bg-card text-card-foreground p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-primary/30">

      {/* Header */}

      <div className="mb-7 flex items-start justify-between">

        <div>

          <h3 className="text-[20px] font-semibold tracking-tight text-foreground">
            Platform Growth
          </h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Monthly user growth across the platform
          </p>

        </div>

        <div className="rounded-xl bg-green-500/10 px-3 py-2">

          <p className="text-sm font-semibold text-green-600 dark:text-green-400">
            +18.6%
          </p>

        </div>

      </div>

      {/* Legend */}

      <div className="mb-6 flex items-center gap-6">

        <div className="flex items-center gap-2">

          <span className="h-3 w-3 rounded-full bg-primary" />

          <span className="text-sm font-medium text-foreground">
            Active Users
          </span>

        </div>

      </div>

      {/* Chart */}

      <div className="h-[340px] w-full">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart
            data={chartData}
            margin={{
              top: 10,
              right: 10,
              left: -20,
              bottom: 0,
            }}
          >

            <defs>

              <linearGradient
                id="growthGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >

                <stop
                  offset="0%"
                  stopColor="currentColor"
                  className="text-primary"
                  stopOpacity={0.22}
                />

                <stop
                  offset="100%"
                  stopColor="currentColor"
                  className="text-primary"
                  stopOpacity={0}
                />

              </linearGradient>

            </defs>

            <CartesianGrid
              stroke="hsl(var(--border))"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tick={{
                fill: "hsl(var(--muted-foreground))",
                fontSize: 13,
              }}
            />

            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{
                fill: "hsl(var(--muted-foreground))",
                fontSize: 13,
              }}
            />

            <Tooltip
              cursor={{
                stroke: "hsl(var(--primary))",
                strokeDasharray: "4 4",
              }}
              contentStyle={{
                background: "hsl(var(--card))",
                color: "hsl(var(--foreground))",
                border: "1px solid hsl(var(--border))",
                borderRadius: 12,
                boxShadow: "0 10px 30px rgba(0,0,0,.15)",
                fontSize: 13,
              }}
            />

            <Area
              type="monotone"
              dataKey="users"
              stroke="hsl(var(--primary))"
              strokeWidth={3}
              fill="url(#growthGradient)"
              activeDot={{
                r: 6,
                fill: "hsl(var(--primary))",
                stroke: "hsl(var(--card))",
                strokeWidth: 3,
              }}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

      {/* Bottom Stats */}

      <div className="mt-8 grid grid-cols-3 gap-5">

        <div className="rounded-xl bg-muted p-4 transition-colors duration-300">

          <p className="text-sm text-muted-foreground">
            New Users
          </p>

          <h4 className="mt-2 text-2xl font-bold text-foreground">
            2,486
          </h4>

        </div>

        <div className="rounded-xl bg-muted p-4 transition-colors duration-300">

          <p className="text-sm text-muted-foreground">
            Monthly Growth
          </p>

          <h4 className="mt-2 text-2xl font-bold text-foreground">
            +18.6%
          </h4>

        </div>

        <div className="rounded-xl bg-muted p-4 transition-colors duration-300">

          <p className="text-sm text-muted-foreground">
            Total Members
          </p>

          <h4 className="mt-2 text-2xl font-bold text-foreground">
            8.9K
          </h4>

        </div>

      </div>

    </section>
  );
};

export default PlatformGrowth;