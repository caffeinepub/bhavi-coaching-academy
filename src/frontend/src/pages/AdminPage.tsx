import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useGetAllEnquiries } from "@/hooks/useQueries";
import { Link } from "@tanstack/react-router";
import { AlertCircle, ArrowLeft, GraduationCap, InboxIcon } from "lucide-react";
import { motion } from "motion/react";

const courseColorMap: Record<string, string> = {
  "Basic Computer Instructor": "bg-blue-100 text-blue-800 border-blue-200",
  "Senior Computer Instructor":
    "bg-purple-100 text-purple-800 border-purple-200",
  "Informatics Assistant": "bg-emerald-100 text-emerald-800 border-emerald-200",
};

function formatTimestamp(timestamp: bigint): string {
  try {
    // ICP timestamps are in nanoseconds
    const ms = Number(timestamp / BigInt(1_000_000));
    if (ms === 0) return "—";
    const date = new Date(ms);
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "—";
  }
}

export default function AdminPage() {
  const { data: enquiries, isLoading, isError, refetch } = useGetAllEnquiries();

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="bg-navy shadow-md shadow-navy/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to="/" data-ocid="nav.home_link">
              <Button
                variant="ghost"
                size="sm"
                className="text-white/70 hover:text-white hover:bg-white/10 -ml-2"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Site
              </Button>
            </Link>
            <div className="h-6 w-px bg-white/20" />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gold/20 border border-gold/30 flex items-center justify-center">
                <GraduationCap className="w-4 h-4 text-gold" />
              </div>
              <span className="text-white font-display font-bold">
                Admin Panel
              </span>
            </div>
          </div>
          <span className="text-white/50 text-sm hidden sm:block">
            Bhavi Coaching Academy
          </span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8 flex items-start justify-between"
        >
          <div>
            <h1 className="font-display text-3xl font-bold text-navy mb-1">
              Enquiries
            </h1>
            <p className="text-muted-foreground text-sm">
              All student enquiries submitted through the website.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {!isLoading && enquiries && (
              <div className="px-4 py-2 bg-navy/8 rounded-lg">
                <span className="text-navy font-bold text-lg">
                  {enquiries.length}
                </span>
                <span className="text-muted-foreground text-xs ml-1">
                  total
                </span>
              </div>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => refetch()}
              className="border-navy text-navy hover:bg-navy hover:text-white"
            >
              Refresh
            </Button>
          </div>
        </motion.div>

        {/* Loading state */}
        {isLoading && (
          <div
            data-ocid="admin.loading_state"
            className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden"
          >
            <div className="p-6 space-y-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex gap-4">
                  <Skeleton className="h-4 w-8" />
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-36" />
                  <Skeleton className="h-4 w-48" />
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Error state */}
        {isError && !isLoading && (
          <div
            data-ocid="admin.error_state"
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mb-4">
              <AlertCircle className="w-7 h-7 text-destructive" />
            </div>
            <h3 className="font-display font-bold text-navy text-xl mb-2">
              Failed to Load Enquiries
            </h3>
            <p className="text-muted-foreground text-sm mb-4">
              There was an error fetching the enquiries. Please try again.
            </p>
            <Button
              onClick={() => refetch()}
              className="bg-navy text-white hover:bg-navy-light"
            >
              Try Again
            </Button>
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !isError && enquiries && enquiries.length === 0 && (
          <div
            data-ocid="admin.empty_state"
            className="flex flex-col items-center justify-center py-20 text-center bg-white rounded-2xl border border-border/50 shadow-sm"
          >
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
              <InboxIcon className="w-7 h-7 text-muted-foreground" />
            </div>
            <h3 className="font-display font-bold text-navy text-xl mb-2">
              No Enquiries Yet
            </h3>
            <p className="text-muted-foreground text-sm">
              Student enquiries will appear here once submitted.
            </p>
          </div>
        )}

        {/* Enquiries table */}
        {!isLoading && !isError && enquiries && enquiries.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden"
          >
            <div className="overflow-x-auto">
              <Table data-ocid="admin.table">
                <TableHeader>
                  <TableRow className="bg-muted/50 hover:bg-muted/50">
                    <TableHead className="text-navy font-bold text-xs w-16">
                      ID
                    </TableHead>
                    <TableHead className="text-navy font-bold text-xs">
                      Name
                    </TableHead>
                    <TableHead className="text-navy font-bold text-xs">
                      Email
                    </TableHead>
                    <TableHead className="text-navy font-bold text-xs">
                      Phone
                    </TableHead>
                    <TableHead className="text-navy font-bold text-xs">
                      Course
                    </TableHead>
                    <TableHead className="text-navy font-bold text-xs max-w-xs">
                      Message
                    </TableHead>
                    <TableHead className="text-navy font-bold text-xs">
                      Date
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {enquiries.map((enquiry, idx) => (
                    <TableRow
                      key={enquiry.id.toString()}
                      data-ocid="admin.row"
                      className="hover:bg-muted/30 transition-colors"
                    >
                      <TableCell className="font-mono text-xs text-muted-foreground">
                        #{(idx + 1).toString().padStart(3, "0")}
                      </TableCell>
                      <TableCell className="font-semibold text-navy text-sm">
                        {enquiry.name}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        <a
                          href={`mailto:${enquiry.email}`}
                          className="hover:text-primary transition-colors"
                        >
                          {enquiry.email}
                        </a>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        <a
                          href={`tel:${enquiry.phone}`}
                          className="hover:text-primary transition-colors"
                        >
                          {enquiry.phone}
                        </a>
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={`text-xs border font-medium ${
                            courseColorMap[enquiry.course] ||
                            "bg-secondary text-secondary-foreground border-border"
                          }`}
                        >
                          {enquiry.course}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground max-w-xs">
                        <p
                          className="truncate max-w-[200px]"
                          title={enquiry.message}
                        >
                          {enquiry.message || "—"}
                        </p>
                      </TableCell>
                      <TableCell className="text-xs text-muted-foreground whitespace-nowrap">
                        {formatTimestamp(enquiry.timestamp)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
