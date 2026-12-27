import {
  useMutation,
  useQuery,
  useQueryClient,
} from '@tanstack/react-query';

import { offerService } from './offer.service';
import {
  CreateOfferDto,
  InviteBorrowerDto,
} from './offer.types';

export const offerKeys = {
  all: ['offers'] as const,
  mine: () => [...offerKeys.all, 'mine'] as const,
  detail: (id: string) =>
    [...offerKeys.all, 'detail', id] as const,

  invitations: ['loan-invites'] as const,
  invitation: (id: string) =>
    ['loan-invitations', id] as const,
};

// Funder: create offer
export function useCreateOffer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateOfferDto) =>
      offerService.createOffer(data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: offerKeys.mine(),
      });
    },
  });
}

export function usePublishOffer(offerId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (offerId: string) =>
      offerService.publishOffer(offerId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: offerKeys.detail(offerId),
      });
    },
  });
}

// Funder: invite borrower
export function useInviteBorrower(offerId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: InviteBorrowerDto) =>
      offerService.inviteBorrower(offerId, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: offerKeys.mine(),
      });

      queryClient.invalidateQueries({
        queryKey: offerKeys.detail(offerId),
      });
    },
  });
}

// Funder: view created offers
export function useMyOffers() {
  return useQuery({
    queryKey: offerKeys.mine(),
    queryFn: offerService.getMyOffers,
  });
}

// View one offer
export function useOffer(id: string) {
  return useQuery({
    queryKey: offerKeys.detail(id),
    queryFn: () => offerService.getOffer(id),
    enabled: Boolean(id),
  });
}

// Borrower: view received invitations
export function useMyInvitations() {
  return useQuery({
    queryKey: offerKeys.invitations,
    queryFn: offerService.getMyInvitations,
  });
}

// Borrower: view invitation
export function useInvitation(id: string) {
  return useQuery({
    queryKey: offerKeys.invitation(id),
    queryFn: () => offerService.getInvitation(id),
    enabled: Boolean(id),
  });
}

// Borrower: accept invitation
export function useAcceptInvitation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: offerService.acceptInvitation,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: offerKeys.invitations,
      });

      queryClient.invalidateQueries({
        queryKey: ['loans'],
      });
    },
  });
}

// Borrower: decline invitation
export function useDeclineInvitation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: offerService.declineInvitation,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: offerKeys.invitations,
      });
    },
  });
}

// Funder: withdraw offer
export function useWithdrawOffer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: offerService.withdrawOffer,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: offerKeys.mine(),
      });
    },
  });
}