import React, { useEffect, useState } from "react"
import axios from "axios"
import {
    Trophy, Medal, Search, Crown, Loader2, AlertCircle
} from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

// Helper: Get Initials from Name
const getInitials = (name) => {
    if (!name) return "AN"
    return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
}

export function LeaderboardPage() {
    const [leaderboardData, setLeaderboardData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [filter, setFilter] = useState("")

    // FETCH DATA FROM MONGODB API
    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                setLoading(true)
                // REPLACE THIS URL with your actual backend endpoint
                // e.g., "http://localhost:5000/api/scores"
                const response = await axios.get("http://localhost:5000/api/scores")

                // Sort by Score (High to Low)
                const sortedData = response.data.sort((a, b) => b.score - a.score)

                setLeaderboardData(sortedData)
            } catch (err) {
                console.error("Failed to fetch leaderboard:", err)
                setError("Failed to load leaderboard data.")
            } finally {
                setLoading(false)
            }
        }

        fetchLeaderboard()
    }, [])

    // Filter logic for search bar
    const filteredData = leaderboardData.filter(item =>
        (item.name?.toLowerCase() || "").includes(filter.toLowerCase()) ||
        (item.category?.toLowerCase() || "").includes(filter.toLowerCase())
    )

    const topThree = filteredData.slice(0, 3)
    const restOfList = filteredData.slice(3)

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )
    }

    if (error) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center">
                <AlertCircle className="h-10 w-10 text-destructive" />
                <p className="text-lg font-medium">{error}</p>
                <Button onClick={() => window.location.reload()}>Try Again</Button>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-background relative overflow-hidden">

            {/* Background Decor */}
            <div className="absolute inset-0 -z-10 h-full w-full bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-size-[14px_24px]"></div>
            <div className="absolute left-1/2 top-0 -z-10 h-75 w-125 -translate-x-1/2 rounded-full bg-primary/20 blur-[100px]"></div>

            <div className="container mx-auto px-4 py-12 max-w-5xl space-y-12">

                {/* Header */}
                <div className="text-center space-y-4">
                    <Badge variant="outline" className="px-4 py-1 border-primary/20 bg-primary/5 text-primary">
                        <Trophy className="mr-2 h-3 w-3" /> Hall of Fame
                    </Badge>
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Global Leaderboard</h1>
                    <p className="text-muted-foreground max-w-lg mx-auto">
                        See who's topping the charts. Can you beat the highest score?
                    </p>
                </div>

                {/* TOP 3 PODIUM */}
                {topThree.length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end mb-12">

                        {/* Rank 2 (Left) */}
                        {topThree[1] && (
                            <Card className="order-2 md:order-1 border-slate-300/50 bg-linear-to-b from-slate-50/50 to-slate-100/50 dark:from-slate-900/50 dark:to-slate-900/20 transform hover:-translate-y-2 transition-all duration-300">
                                <CardHeader className="text-center pb-2">
                                    <div className="mx-auto bg-slate-200 dark:bg-slate-800 p-3 rounded-full w-fit mb-2 ring-4 ring-slate-100 dark:ring-slate-800">
                                        <Medal className="h-8 w-8 text-slate-400" />
                                    </div>
                                    <Badge variant="secondary" className="mx-auto bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300">Rank 2</Badge>
                                </CardHeader>
                                <CardContent className="text-center space-y-2">
                                    <h3 className="font-bold text-xl truncate">{topThree[1].name}</h3>
                                    <div className="text-3xl font-black text-slate-500">
                                        {topThree[1].score}<span className="text-sm font-medium text-muted-foreground">/{topThree[1].total}</span>
                                    </div>
                                    <p className="text-xs text-muted-foreground truncate">{topThree[1].category}</p>
                                </CardContent>
                            </Card>
                        )}

                        {/* Rank 1 (Center) */}
                        {topThree[0] && (
                            <Card className="order-1 md:order-2 border-yellow-500/50 bg-linear-to-b from-yellow-50/50 to-yellow-100/50 dark:from-yellow-900/20 dark:to-yellow-900/10 transform hover:-translate-y-4 transition-all duration-300 shadow-xl shadow-yellow-500/10 z-10 relative">
                                <div className="absolute -top-6 left-1/2 -translate-x-1/2">
                                    <Crown className="h-12 w-12 text-yellow-500 fill-yellow-500 animate-bounce" />
                                </div>
                                <CardHeader className="text-center pb-2 pt-8">
                                    <Avatar className="h-24 w-24 mx-auto border-4 border-yellow-500 shadow-lg">
                                        <AvatarFallback className="bg-yellow-100 text-yellow-700 text-2xl font-bold">
                                            {getInitials(topThree[0].name)}
                                        </AvatarFallback>
                                    </Avatar>
                                </CardHeader>
                                <CardContent className="text-center space-y-2">
                                    <h3 className="font-bold text-2xl truncate">{topThree[0].name}</h3>
                                    <div className="text-5xl font-black text-yellow-600">
                                        {topThree[0].score}<span className="text-lg font-medium text-muted-foreground">/{topThree[0].total}</span>
                                    </div>
                                    <Badge className="bg-yellow-500 hover:bg-yellow-600">Champion</Badge>
                                    <p className="text-sm font-medium text-muted-foreground mt-2 truncate">{topThree[0].category}</p>
                                </CardContent>
                            </Card>
                        )}

                        {/* Rank 3 (Right) */}
                        {topThree[2] && (
                            <Card className="order-3 border-amber-700/30 bg-linear-to-b from-orange-50/50 to-orange-100/50 dark:from-orange-900/20 dark:to-orange-900/10 transform hover:-translate-y-2 transition-all duration-300">
                                <CardHeader className="text-center pb-2">
                                    <div className="mx-auto bg-orange-100 dark:bg-orange-900/50 p-3 rounded-full w-fit mb-2 ring-4 ring-orange-50 dark:ring-orange-900/30">
                                        <Medal className="h-8 w-8 text-amber-700" />
                                    </div>
                                    <Badge variant="secondary" className="mx-auto bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">Rank 3</Badge>
                                </CardHeader>
                                <CardContent className="text-center space-y-2">
                                    <h3 className="font-bold text-xl truncate">{topThree[2].name}</h3>
                                    <div className="text-3xl font-black text-amber-700">
                                        {topThree[2].score}<span className="text-sm font-medium text-muted-foreground">/{topThree[2].total}</span>
                                    </div>
                                    <p className="text-xs text-muted-foreground truncate">{topThree[2].category}</p>
                                </CardContent>
                            </Card>
                        )}
                    </div>
                )}

                {/* MAIN LIST TABLE */}
                <Card className="border-muted/60 shadow-sm">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
                        <div className="space-y-1">
                            <CardTitle>All Players</CardTitle>
                            <p className="text-sm text-muted-foreground">Recent scores from the community.</p>
                        </div>
                        <div className="relative w-full max-w-xs hidden sm:block">
                            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Search player or category..."
                                className="pl-9"
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                            />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="w-20">Rank</TableHead>
                                    <TableHead>Player</TableHead>
                                    <TableHead className="hidden md:table-cell">Category</TableHead>
                                    <TableHead className="hidden sm:table-cell">Date</TableHead>
                                    <TableHead className="text-right">Score</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {restOfList.map((item, index) => (
                                    <TableRow key={item._id || index} className="hover:bg-muted/50 transition-colors">
                                        <TableCell className="font-medium text-muted-foreground">#{index + 4}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Avatar className="h-8 w-8 border">
                                                    <AvatarFallback className="text-xs bg-primary/10 text-primary font-bold">
                                                        {getInitials(item.name)}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div className="flex flex-col">
                                                    <span className="font-semibold text-sm">{item.name}</span>
                                                    <span className="text-xs text-muted-foreground md:hidden">{item.category}</span>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell className="hidden md:table-cell">
                                            <Badge variant="outline" className="font-normal opacity-80">
                                                {item.category}
                                            </Badge>
                                        </TableCell>
                                        <TableCell className="hidden sm:table-cell text-muted-foreground text-sm">
                                            {item.date}
                                        </TableCell>
                                        <TableCell className="text-right font-bold">
                                            {item.score} <span className="text-muted-foreground font-normal text-xs">/ {item.total}</span>
                                        </TableCell>
                                    </TableRow>
                                ))}

                                {restOfList.length === 0 && (
                                    <TableRow>
                                        <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                                            No other players found.
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>

            </div>
        </div>
    )
}