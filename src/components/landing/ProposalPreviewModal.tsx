import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, Sparkles, CheckCircle2, FileText, Printer } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ProposalPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLaunchCalculator: () => void;
}

export const ProposalPreviewModal: React.FC<ProposalPreviewModalProps> = ({
  isOpen,
  onClose,
  onLaunchCalculator,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-md"
          />

          {/* Modal Paper Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative w-full max-w-3xl rounded-3xl bg-card border border-amber-500/30 p-6 sm:p-10 shadow-2xl z-10 space-y-6 max-h-[90vh] overflow-y-auto text-foreground"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute top-5 right-5 h-9 w-9 rounded-full bg-muted/60 flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Proposal Letterhead */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-border/80 gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-display text-2xl font-bold tracking-tight text-foreground">
                    KS FARMS ESTATE
                  </span>
                  <span className="text-[10px] uppercase tracking-widest px-2 py-0.5 rounded-md bg-amber-500/15 text-amber-600 dark:text-amber-400 font-semibold border border-amber-500/30">
                    Official Quotation
                  </span>
                </div>
                <p className="text-xs text-muted-foreground font-body">
                  Grand Ballroom & Gourmet Catering Estimate • Ref: KSF-2026-889
                </p>
              </div>

              <div className="text-left sm:text-right text-xs font-body text-muted-foreground">
                <div>Date: 15 October 2026</div>
                <div className="text-foreground font-medium">Valid for 30 Days</div>
              </div>
            </div>

            {/* Client & Event Meta */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 text-xs font-body">
              <div>
                <span className="text-muted-foreground block text-[11px]">Event Name</span>
                <span className="font-bold text-foreground font-display text-base">
                  Kapoor & Sharma Wedding
                </span>
              </div>
              <div>
                <span className="text-muted-foreground block text-[11px]">Guest Count</span>
                <span className="font-bold text-foreground font-display text-base">
                  500 Attendees (3 Days)
                </span>
              </div>
              <div>
                <span className="text-muted-foreground block text-[11px]">Venue Assigned</span>
                <span className="font-bold text-foreground font-display text-base">
                  Grand Crystal Ballroom
                </span>
              </div>
            </div>

            {/* Itemized Estimate Summary Table */}
            <div className="space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-body">
                Event Cost Breakdown
              </span>

              <div className="border border-border/70 rounded-2xl overflow-hidden">
                <table className="w-full text-xs font-body">
                  <thead className="bg-muted/50 text-muted-foreground border-b border-border/70 text-left">
                    <tr>
                      <th className="p-3">Department / Service</th>
                      <th className="p-3">Calculation Basis</th>
                      <th className="p-3 text-right">Estimated Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    <tr>
                      <td className="p-3 font-medium text-foreground">
                        Day 1 - Sangeet & Chaat Lounge
                      </td>
                      <td className="p-3 text-muted-foreground">500 guests @ ₹850/plate</td>
                      <td className="p-3 text-right font-semibold">₹4,25,000</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-foreground">
                        Day 2 - Royal Wedding Gala Feast
                      </td>
                      <td className="p-3 text-muted-foreground">500 guests @ ₹1,450/plate</td>
                      <td className="p-3 text-right font-semibold">₹7,25,000</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-foreground">
                        Live Mithai Station & Bulk Confections
                      </td>
                      <td className="p-3 text-muted-foreground">40kg Kaju Katli & Live Jalebi</td>
                      <td className="p-3 text-right font-semibold">₹1,10,000</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-foreground">
                        Ballroom Venue & Mandap Logistics
                      </td>
                      <td className="p-3 text-muted-foreground">Lighting, Generator & Rent</td>
                      <td className="p-3 text-right font-semibold">₹1,50,000</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium text-foreground">
                        Hospitality Crew, Gas & Wastage Buffer
                      </td>
                      <td className="p-3 text-muted-foreground">12 Waiters + Gas + 5% Buffer</td>
                      <td className="p-3 text-right font-semibold">₹68,500</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Total Quotation Highlight */}
            <div className="flex flex-col sm:flex-row items-center justify-between p-5 rounded-2xl bg-card border border-amber-500/30 shadow-soft">
              <div>
                <span className="text-xs text-muted-foreground font-body block">
                  Total Comprehensive Proposal
                </span>
                <span className="font-display text-3xl font-bold text-amber-600 dark:text-amber-400">
                  ₹14,78,500
                </span>
              </div>
              <div className="text-left sm:text-right mt-2 sm:mt-0">
                <span className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                  Effective Rate: ₹985 / plate average
                </span>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
              <Button
                variant="outline"
                onClick={onClose}
                className="w-full sm:w-auto text-xs font-body"
              >
                Close Preview
              </Button>
              <Button
                onClick={() => {
                  onClose();
                  onLaunchCalculator();
                }}
                className="w-full sm:w-auto gap-2 gradient-primary text-primary-foreground font-semibold text-xs font-body shadow-gold-glow"
              >
                <span>Generate Your Custom Proposal</span>
                <Sparkles className="w-3.5 h-3.5" />
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
