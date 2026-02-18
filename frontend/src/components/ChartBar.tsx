import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

interface ChartBarProps {
  data: {}
}

export function ChartBar({data}: ChartBarProps) {

  

    const chartData = Object.keys(data).map((key, index) => {
      const typeKey = key.toLowerCase()
      return {
        type: typeKey,
        amount: data[key as keyof typeof data],
        fill: `var(--chart-${index + 1})`, 
      }
    });

    const chartConfig = {
      amount: { label: "R$" },
      ...chartData.reduce((acc, item, index) => {
        acc[item.type] = {
          label: item.type.charAt(0).toUpperCase() + item.type.slice(1),
          color: `var(--chart-${index + 1})`
        };
      return acc;
    }, {} as Record<string, { label: string; color: string }>)
  } satisfies ChartConfig;

  return (
    <>
      <ChartContainer config={chartConfig}>
        <BarChart accessibilityLayer data={chartData}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="type"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) =>
              chartConfig[value as keyof typeof chartConfig]?.label
            }
          />
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel />}
          />
          <Bar
            dataKey="amount"
            strokeWidth={2}
            radius={8}
            activeIndex={2}
          />
        </BarChart>
      </ChartContainer>
    </>
  )
}
