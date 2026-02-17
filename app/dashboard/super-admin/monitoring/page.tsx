"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CustomBreadcrumb } from "@/components/ui/custom-breadcrumb";
import { Activity, Server, AlertCircle, CheckCircle2 } from "lucide-react";

export default function MonitoringSistemPage() {
  return (
    <div className="flex flex-col gap-6">
      <CustomBreadcrumb
        homePath="/dashboard/super-admin"
        items={[{ label: "Monitoring Sistem" }]}
      />

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Monitoring Sistem</h1>
        <p className="text-muted-foreground">
          Real-time metrics, error logs, dan status infrastruktur.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
         <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">API Response Time</CardTitle>
                <Activity className="h-4 w-4 text-blue-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">45ms</div>
                <p className="text-xs text-muted-foreground">Average last 1 hour</p>
            </CardContent>
         </Card>
         <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Throughput</CardTitle>
                <Server className="h-4 w-4 text-purple-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">1.2k req/s</div>
                <p className="text-xs text-muted-foreground">Peak at 09:30 AM</p>
            </CardContent>
         </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Error Rate</CardTitle>
                <AlertCircle className="h-4 w-4 text-rose-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">0.05%</div>
                <p className="text-xs text-muted-foreground text-emerald-600">Within acceptable limits</p>
            </CardContent>
         </Card>
         <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Sessions</CardTitle>
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">3,450</div>
                <p className="text-xs text-muted-foreground">Currently online</p>
            </CardContent>
         </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card className="col-span-2">
            <CardHeader>
                <CardTitle>System Logs</CardTitle>
                <CardDescription>Recent critical application events.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Level</TableHead>
                            <TableHead>Message</TableHead>
                            <TableHead>Timestamp</TableHead>
                            <TableHead>Service</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        <TableRow>
                            <TableCell><Badge variant="destructive">ERROR</Badge></TableCell>
                            <TableCell className="font-medium font-mono text-xs">Connection timeout: Redis cluster A</TableCell>
                            <TableCell className="text-sm text-muted-foreground">2024-02-17 10:15:22</TableCell>
                            <TableCell>Cache Service</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell><Badge variant="outline" className="text-amber-600 border-amber-200 bg-amber-50">WARN</Badge></TableCell>
                            <TableCell className="font-medium font-mono text-xs">High memory usage detected (85%)</TableCell>
                            <TableCell className="text-sm text-muted-foreground">2024-02-17 09:45:10</TableCell>
                            <TableCell>Worker Node 3</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell><Badge variant="destructive">ERROR</Badge></TableCell>
                            <TableCell className="font-medium font-mono text-xs">Failed to generate PDF report: limit reached</TableCell>
                            <TableCell className="text-sm text-muted-foreground">2024-02-17 08:30:05</TableCell>
                            <TableCell>Report Service</TableCell>
                        </TableRow>
                        <TableRow>
                            <TableCell><Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50">INFO</Badge></TableCell>
                            <TableCell className="font-medium font-mono text-xs">Scheduled backup completed successfully</TableCell>
                            <TableCell className="text-sm text-muted-foreground">2024-02-17 03:00:00</TableCell>
                            <TableCell>Backup Job</TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Database Performance</CardTitle>
                <CardDescription>Query statistics.</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                    <div>
                        <div className="flex justify-between mb-1 text-sm">
                            <span className="text-muted-foreground">Reads/sec</span>
                            <span className="font-semibold">4.5k</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                            <div className="bg-blue-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between mb-1 text-sm">
                            <span className="text-muted-foreground">Writes/sec</span>
                            <span className="font-semibold">850</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                            <div className="bg-purple-500 h-2 rounded-full" style={{ width: '40%' }}></div>
                        </div>
                    </div>
                     <div>
                        <div className="flex justify-between mb-1 text-sm">
                            <span className="text-muted-foreground">Avg Query Duration</span>
                            <span className="font-semibold">12ms</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                            <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '20%' }}></div>
                        </div>
                    </div>
                </div>
                <div className="mt-8 pt-6 border-t">
                    <h4 className="font-semibold mb-2 text-sm">Slow Queries</h4>
                    <ul className="space-y-2 text-xs font-mono text-muted-foreground">
                        <li className="truncate p-2 bg-muted rounded">SELECT * FROM logs WHERE created_at... (120ms)</li>
                        <li className="truncate p-2 bg-muted rounded">UPDATE students SET status = 'Active'... (95ms)</li>
                    </ul>
                </div>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
