import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, ShoppingBag, TrendingUp, UserPlus } from "lucide-react";

export default function AdminPage() {
  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231.89",
      change: "+20.1%",
      icon: DollarSign,
    },
    {
      title: "New Customers",
      value: "2,350",
      change: "+180.1%",
      icon: UserPlus,
    },
    { title: "Sales", value: "12,234", change: "+19%", icon: TrendingUp },
    {
      title: "Products Sold",
      value: "573",
      change: "+201",
      icon: ShoppingBag,
    },
  ];

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="bg-gray-900 border-gray-800">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm text-gray-400">
                {stat.title}
              </CardTitle>
              <stat.icon size={16} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-green-400">
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
