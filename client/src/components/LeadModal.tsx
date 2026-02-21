import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { insertLeadSchema } from "@shared/schema";
import { useCreateLead } from "@/hooks/use-leads";
import { Loader2 } from "lucide-react";
import type { LeadInput } from "@shared/routes";

interface LeadModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function LeadModal({ isOpen, onOpenChange }: LeadModalProps) {
  const { mutate, isPending } = useCreateLead();
  
  const form = useForm<LeadInput>({
    resolver: zodResolver(insertLeadSchema),
    defaultValues: {
      name: "",
      gymName: "",
      email: "",
      phone: "",
    },
  });

  const onSubmit = (data: LeadInput) => {
    mutate(data, {
      onSuccess: () => {
        onOpenChange(false);
        form.reset();
      },
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="bg-secondary/95 backdrop-blur-xl border-white/10 text-foreground sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold font-display uppercase tracking-wide">
            Claim Your <span className="text-primary">Free Strategy Call</span>
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Enter your details below to see if your gym qualifies for our 30-day growth pilot.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-xs uppercase font-bold tracking-wider text-muted-foreground">Full Name</Label>
            <Input 
              id="name" 
              placeholder="John Doe" 
              {...form.register("name")}
              className="bg-background/50 border-white/10 focus:border-primary focus:ring-primary/20" 
            />
            {form.formState.errors.name && (
              <p className="text-xs text-destructive">{form.formState.errors.name.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="gymName" className="text-xs uppercase font-bold tracking-wider text-muted-foreground">Gym Name</Label>
            <Input 
              id="gymName" 
              placeholder="Iron City Fitness" 
              {...form.register("gymName")}
              className="bg-background/50 border-white/10 focus:border-primary focus:ring-primary/20" 
            />
            {form.formState.errors.gymName && (
              <p className="text-xs text-destructive">{form.formState.errors.gymName.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-xs uppercase font-bold tracking-wider text-muted-foreground">Email</Label>
              <Input 
                id="email" 
                type="email"
                placeholder="john@example.com" 
                {...form.register("email")}
                className="bg-background/50 border-white/10 focus:border-primary focus:ring-primary/20" 
              />
              {form.formState.errors.email && (
                <p className="text-xs text-destructive">{form.formState.errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-xs uppercase font-bold tracking-wider text-muted-foreground">Phone</Label>
              <Input 
                id="phone" 
                type="tel"
                placeholder="(555) 123-4567" 
                {...form.register("phone")}
                className="bg-background/50 border-white/10 focus:border-primary focus:ring-primary/20" 
              />
              {form.formState.errors.phone && (
                <p className="text-xs text-destructive">{form.formState.errors.phone.message}</p>
              )}
            </div>
          </div>

          <Button 
            type="submit" 
            className="w-full h-12 text-lg font-bold uppercase tracking-wide bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 mt-2"
            disabled={isPending}
          >
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              "Secure My Spot"
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
