import { useState, useEffect } from "react";
import { Coins, Trophy } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Badge } from "@/components/ui/badge";

export function TokenDisplay() {
  const [tokenBalance, setTokenBalance] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTokenBalance();
  }, []);

  const fetchTokenBalance = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      const { data, error } = await supabase
        .from('tokens' as any)
        .select('amount')
        .eq('user_id', user.id);

      if (error) throw error;
      
      const total = (data as any)?.reduce((sum: number, token: any) => sum + token.amount, 0) || 0;
      setTokenBalance(total);
    } catch (error) {
      console.error('Error fetching token balance:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Badge variant="outline" className="animate-pulse">
        <Coins className="w-4 h-4 mr-1" />
        ---
      </Badge>
    );
  }

  return (
    <Badge className="bg-gradient-secondary text-secondary-foreground">
      <Coins className="w-4 h-4 mr-1" />
      {tokenBalance.toLocaleString()} tokens
    </Badge>
  );
}