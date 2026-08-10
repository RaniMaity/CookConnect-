"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const data = [
  {
    name: "Customers",
    value: 64,
    color: "hsl(var(--primary))",
  },
  {
    name: "Chefs",
    value: 23,
    color: "#C76D1F",
  },
  {
    name: "Admins",
    value: 13,
    color: "#F4B860",
  },
];

const RoleBreakdown = () => {
  return (
    <div className="rounded-2xl border border-border bg-card text-card-foreground p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:border-primary/30">

      {/* Header */}

      <div className="mb-6">

        <h3 className="text-lg font-semibold tracking-tight text-foreground">
          Role Breakdown
        </h3>

        <p className="mt-1 text-sm text-muted-foreground">
          User distribution by platform role
        </p>

      </div>

      {/* Chart */}

      <div className="relative mx-auto h-[250px] w-[250px]">

        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              innerRadius={72}
              outerRadius={100}
              stroke="none"
              paddingAngle={4}
            >

              {data.map((item) => (
                <Cell
                  key={item.name}
                  fill={item.color}
                />
              ))}

            </Pie>

          </PieChart>
        </ResponsiveContainer>

        {/* Center */}

        <div className="absolute inset-0 flex flex-col items-center justify-center">

          <span className="text-[34px] font-bold text-foreground">
            8.4K
          </span>

          <span className="text-sm text-muted-foreground">
            Total Users
          </span>

        </div>

      </div>

      {/* ================= Legend ================= */}

      <div className="mt-8 space-y-4">

        {data.map((item) => (

          <div
            key={item.name}
            className="flex items-center justify-between"
          >

            {/* Left */}

            <div className="flex items-center gap-3">

              <span
                className="h-3 w-3 rounded-full"
                style={{
                  backgroundColor: item.color,
                }}
              />

              <span className="text-sm font-medium text-foreground">
                {item.name}
              </span>

            </div>

            {/* Right */}

            <div className="flex items-center gap-3">

              <span className="text-sm font-semibold text-foreground">
                {item.value}%
              </span>

              <div className="h-2 w-24 overflow-hidden rounded-full bg-muted">

                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${item.value}%`,
                    backgroundColor: item.color,
                  }}
                />

              </div>

            </div>

          </div>

        ))}

      </div>

      {/* ================= Footer ================= */}

      <div className="mt-8 rounded-xl bg-muted p-4 transition-colors duration-300">

        <div className="flex items-center justify-between">

          <div>

            <p className="text-sm font-medium text-foreground">
              Active Users
            </p>

            <p className="mt-1 text-xs text-muted-foreground">
              Last updated today
            </p>

          </div>

          <div className="text-right">

            <h4 className="text-xl font-bold text-foreground">
              +18.6%
            </h4>

            <p className="text-xs text-green-600 dark:text-green-400">
              vs last month
            </p>

          </div>

        </div>

      </div>

    </div>
  );
};

export default RoleBreakdown;