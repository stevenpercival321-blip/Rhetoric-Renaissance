import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Swords, Search, Clock, Trophy, Users, Crown, Check, X, Play, Loader2 } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

interface BattleUser {
  id: string;
  username: string | null;
  firstName: string | null;
}

interface Battle {
  id: string;
  challengerId: string;
  opponentId: string;
  status: string;
  difficulty: string;
  questionCount: number;
  challengerScore: number | null;
  opponentScore: number | null;
  challengerCompletedAt: string | null;
  opponentCompletedAt: string | null;
  winnerId: string | null;
  createdAt: string;
  challenger: BattleUser | null;
  opponent: BattleUser | null;
}

interface SearchUser {
  id: string;
  username: string | null;
  firstName: string | null;
  profileImageUrl: string | null;
}

export default function Battle() {
  const { user, isPremium } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [username, setUsername] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOpponent, setSelectedOpponent] = useState<SearchUser | null>(null);
  const [difficulty, setDifficulty] = useState("All");
  const [questionCount, setQuestionCount] = useState("10");
  const [challengeDialogOpen, setChallengeDialogOpen] = useState(false);

  const { data: battles = [], isLoading: battlesLoading } = useQuery<Battle[]>({
    queryKey: ["/api/battles"],
    enabled: isPremium,
  });

  const { data: searchResults = [], isLoading: searchLoading } = useQuery<SearchUser[]>({
    queryKey: ["/api/users/search", searchQuery],
    queryFn: () => searchQuery.length >= 2 
      ? fetch(`/api/users/search?q=${encodeURIComponent(searchQuery)}`).then(r => r.json())
      : Promise.resolve([]),
    enabled: searchQuery.length >= 2 && isPremium,
  });

  const setUsernameMutation = useMutation({
    mutationFn: (newUsername: string) => apiRequest("POST", "/api/username", { username: newUsername }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      toast({ title: "Username set!", description: "You can now challenge other scholars." });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message || "Failed to set username", variant: "destructive" });
    },
  });

  const createBattleMutation = useMutation({
    mutationFn: (data: { opponentId: string; difficulty: string; questionCount: number }) =>
      apiRequest("POST", "/api/battles", data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/battles"] });
      setChallengeDialogOpen(false);
      setSelectedOpponent(null);
      setSearchQuery("");
      toast({ title: "Challenge sent!", description: "Waiting for your opponent to accept." });
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message || "Failed to send challenge", variant: "destructive" });
    },
  });

  const acceptBattleMutation = useMutation({
    mutationFn: (battleId: string) => apiRequest("POST", `/api/battles/${battleId}/accept`, {}),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/battles"] });
      toast({ title: "Challenge accepted!", description: "Let the battle begin!" });
    },
  });

  const declineBattleMutation = useMutation({
    mutationFn: (battleId: string) => apiRequest("POST", `/api/battles/${battleId}/decline`, {}),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/battles"] });
      toast({ title: "Challenge declined" });
    },
  });

  if (!isPremium) {
    return (
      <div className="max-w-4xl mx-auto py-8 px-4">
        <Card className="text-center p-8">
          <Crown className="w-16 h-16 mx-auto text-amber-500 mb-4" />
          <h2 className="text-2xl font-serif font-bold mb-4">Battle Mode - Premium Feature</h2>
          <p className="text-muted-foreground mb-6">
            Challenge your friends to rhetorical duels! Upgrade to Scholar's License to unlock Battle Mode.
          </p>
          <Link href="/upgrade">
            <Button size="lg" data-testid="button-upgrade-battle">
              <Crown className="mr-2 w-5 h-5" />
              Upgrade to Premium
            </Button>
          </Link>
        </Card>
      </div>
    );
  }

  const pendingChallenges = battles.filter(b => b.status === "pending" && b.opponentId === user?.id);
  const outgoingChallenges = battles.filter(b => b.status === "pending" && b.challengerId === user?.id);
  const activeBattles = battles.filter(b => b.status === "active");
  const completedBattles = battles.filter(b => b.status === "completed");

  const needsUsername = !user?.username;

  const handleSetUsername = () => {
    if (username.length >= 3 && username.length <= 20) {
      setUsernameMutation.mutate(username);
    }
  };

  const handleCreateChallenge = () => {
    if (selectedOpponent) {
      createBattleMutation.mutate({
        opponentId: selectedOpponent.id,
        difficulty,
        questionCount: parseInt(questionCount),
      });
    }
  };

  const getOpponentName = (battle: Battle) => {
    const isChallenger = battle.challengerId === user?.id;
    const opponent = isChallenger ? battle.opponent : battle.challenger;
    return opponent?.username || opponent?.firstName || "Unknown";
  };

  const getBattleResult = (battle: Battle) => {
    if (!battle.winnerId) return "draw";
    return battle.winnerId === user?.id ? "won" : "lost";
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <Swords className="w-12 h-12 mx-auto text-primary mb-4" />
        <h1 className="text-4xl font-serif font-bold mb-2">Battle Arena</h1>
        <p className="text-muted-foreground">Challenge your friends to rhetorical duels!</p>
      </motion.div>

      {needsUsername ? (
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle className="font-serif">Set Your Username</CardTitle>
            <CardDescription>
              Choose a username so other scholars can find and challenge you.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Input
              placeholder="Enter username (3-20 characters)"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              maxLength={20}
              data-testid="input-username"
            />
            <Button 
              onClick={handleSetUsername}
              disabled={username.length < 3 || setUsernameMutation.isPending}
              className="w-full"
              data-testid="button-set-username"
            >
              {setUsernameMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
              Set Username
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <div className="flex justify-center">
            <Dialog open={challengeDialogOpen} onOpenChange={setChallengeDialogOpen}>
              <DialogTrigger asChild>
                <Button size="lg" className="gap-2" data-testid="button-new-challenge">
                  <Swords className="w-5 h-5" />
                  Challenge a Friend
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle className="font-serif">Create Challenge</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Search for opponent by username</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="Search username..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                        data-testid="input-search-opponent"
                      />
                    </div>
                    {searchLoading && <p className="text-sm text-muted-foreground">Searching...</p>}
                    {searchResults.length > 0 && (
                      <div className="border rounded-md max-h-40 overflow-y-auto">
                        {searchResults.map((result) => (
                          <button
                            key={result.id}
                            onClick={() => {
                              setSelectedOpponent(result);
                              setSearchQuery(result.username || "");
                            }}
                            className={`w-full p-3 text-left hover:bg-accent flex items-center gap-3 ${
                              selectedOpponent?.id === result.id ? "bg-accent" : ""
                            }`}
                            data-testid={`user-result-${result.id}`}
                          >
                            <Users className="w-4 h-4" />
                            <span>{result.username || result.firstName}</span>
                          </button>
                        ))}
                      </div>
                    )}
                    {selectedOpponent && (
                      <Badge variant="secondary" className="gap-1">
                        <Check className="w-3 h-3" />
                        Selected: {selectedOpponent.username || selectedOpponent.firstName}
                      </Badge>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>Difficulty</Label>
                    <Select value={difficulty} onValueChange={setDifficulty}>
                      <SelectTrigger data-testid="select-difficulty">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All Levels</SelectItem>
                        <SelectItem value="Apprentice">Apprentice</SelectItem>
                        <SelectItem value="Scholar">Scholar</SelectItem>
                        <SelectItem value="Master">Master</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Number of Questions</Label>
                    <Select value={questionCount} onValueChange={setQuestionCount}>
                      <SelectTrigger data-testid="select-question-count">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="5">5 Questions</SelectItem>
                        <SelectItem value="10">10 Questions</SelectItem>
                        <SelectItem value="15">15 Questions</SelectItem>
                        <SelectItem value="20">20 Questions</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button
                    onClick={handleCreateChallenge}
                    disabled={!selectedOpponent || createBattleMutation.isPending}
                    className="w-full"
                    data-testid="button-send-challenge"
                  >
                    {createBattleMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                    Send Challenge
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          <Tabs defaultValue="pending" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="pending" className="gap-2" data-testid="tab-pending">
                <Clock className="w-4 h-4" />
                Pending {pendingChallenges.length + outgoingChallenges.length > 0 && (
                  <Badge variant="destructive" className="ml-1">{pendingChallenges.length + outgoingChallenges.length}</Badge>
                )}
              </TabsTrigger>
              <TabsTrigger value="active" className="gap-2" data-testid="tab-active">
                <Play className="w-4 h-4" />
                Active {activeBattles.length > 0 && <Badge>{activeBattles.length}</Badge>}
              </TabsTrigger>
              <TabsTrigger value="history" className="gap-2" data-testid="tab-history">
                <Trophy className="w-4 h-4" />
                History
              </TabsTrigger>
            </TabsList>

            <TabsContent value="pending" className="space-y-4 mt-4">
              {pendingChallenges.length === 0 && outgoingChallenges.length === 0 ? (
                <Card className="text-center py-8">
                  <CardContent>
                    <Clock className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No pending challenges</p>
                  </CardContent>
                </Card>
              ) : (
                <>
                  {pendingChallenges.map((battle) => (
                    <Card key={battle.id} data-testid={`battle-pending-${battle.id}`}>
                      <CardContent className="flex items-center justify-between p-4">
                        <div>
                          <p className="font-medium">
                            <span className="font-serif">{battle.challenger?.username || battle.challenger?.firstName}</span> challenges you!
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {battle.questionCount} questions • {battle.difficulty} difficulty
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => acceptBattleMutation.mutate(battle.id)}
                            disabled={acceptBattleMutation.isPending}
                            data-testid={`button-accept-${battle.id}`}
                          >
                            <Check className="w-4 h-4 mr-1" />
                            Accept
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => declineBattleMutation.mutate(battle.id)}
                            disabled={declineBattleMutation.isPending}
                            data-testid={`button-decline-${battle.id}`}
                          >
                            <X className="w-4 h-4 mr-1" />
                            Decline
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                  {outgoingChallenges.map((battle) => (
                    <Card key={battle.id} className="opacity-75" data-testid={`battle-outgoing-${battle.id}`}>
                      <CardContent className="flex items-center justify-between p-4">
                        <div>
                          <p className="font-medium">
                            Waiting for <span className="font-serif">{battle.opponent?.username || battle.opponent?.firstName}</span>
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {battle.questionCount} questions • {battle.difficulty} difficulty
                          </p>
                        </div>
                        <Badge variant="secondary">Pending</Badge>
                      </CardContent>
                    </Card>
                  ))}
                </>
              )}
            </TabsContent>

            <TabsContent value="active" className="space-y-4 mt-4">
              {activeBattles.length === 0 ? (
                <Card className="text-center py-8">
                  <CardContent>
                    <Swords className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No active battles</p>
                  </CardContent>
                </Card>
              ) : (
                activeBattles.map((battle) => {
                  const isChallenger = battle.challengerId === user?.id;
                  const myCompleted = isChallenger ? battle.challengerCompletedAt : battle.opponentCompletedAt;
                  
                  return (
                    <Card key={battle.id} data-testid={`battle-active-${battle.id}`}>
                      <CardContent className="flex items-center justify-between p-4">
                        <div>
                          <p className="font-medium font-serif">
                            Battle vs {getOpponentName(battle)}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {battle.questionCount} questions • {battle.difficulty} difficulty
                          </p>
                        </div>
                        {myCompleted ? (
                          <Badge>Waiting for opponent</Badge>
                        ) : (
                          <Link href={`/battle/${battle.id}`}>
                            <Button size="sm" data-testid={`button-play-${battle.id}`}>
                              <Play className="w-4 h-4 mr-1" />
                              Play Now
                            </Button>
                          </Link>
                        )}
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </TabsContent>

            <TabsContent value="history" className="space-y-4 mt-4">
              {completedBattles.length === 0 ? (
                <Card className="text-center py-8">
                  <CardContent>
                    <Trophy className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                    <p className="text-muted-foreground">No completed battles yet</p>
                  </CardContent>
                </Card>
              ) : (
                completedBattles.map((battle) => {
                  const result = getBattleResult(battle);
                  const isChallenger = battle.challengerId === user?.id;
                  const myScore = isChallenger ? battle.challengerScore : battle.opponentScore;
                  const theirScore = isChallenger ? battle.opponentScore : battle.challengerScore;
                  
                  return (
                    <Card key={battle.id} data-testid={`battle-history-${battle.id}`}>
                      <CardContent className="flex items-center justify-between p-4">
                        <div>
                          <p className="font-medium font-serif">
                            vs {getOpponentName(battle)}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {myScore} - {theirScore} • {battle.difficulty}
                          </p>
                        </div>
                        <Badge
                          variant={result === "won" ? "default" : result === "lost" ? "destructive" : "secondary"}
                          className={result === "won" ? "bg-green-600" : ""}
                        >
                          {result === "won" ? "Victory!" : result === "lost" ? "Defeat" : "Draw"}
                        </Badge>
                      </CardContent>
                    </Card>
                  );
                })
              )}
            </TabsContent>
          </Tabs>
        </>
      )}
    </div>
  );
}
