import { api } from "@/api/axios";

import {
  Offer,
  LoanInvitation,
  CreateOfferDto,
  InviteBorrowerDto,
} from "./offer.types";

export const offerService = {
  // Funder creates an offer
  async createOffer(data: CreateOfferDto) {
    const response = await api.post<Offer>("/lending/offer", data);

    return response.data;
  },

  async publishOffer(offerId: string) {
    const response = await api.post<Offer>(`/lending/offer/${offerId}/publish`);

    return response.data;
  },

  // Funder invites a borrower to an offer
  async inviteBorrower(offerId: string, data: InviteBorrowerDto) {
    console.log(data);

    const response = await api.post<LoanInvitation>(
      `/lending/offer/${offerId}/invitation`,
      data,
    );

    return response.data;
  },

  // Get offers created by the logged-in funder
  async getMyOffers() {
    const response = await api.get<Offer[]>("/lending/my/offer");

    return response.data;
  },

  // Get one offer
  async getOffer(id: string) {
    const response = await api.get<Offer>(`/lending/offer/${id}`);

    return response.data;
  },

  // Get invitations received by the borrower
  async getMyInvitations() {
    try {
      const response = await api.get(
        "/lending/invitations/received",
      );

      return response.data;
    } catch (error) {
      console.error("Failed to fetch invitations:", error);
      throw error;
    }
  },

  // Get invitation details
  async getInvitation(id: string) {
    const response = await api.get<LoanInvitation>(
      `/lending/invitations/${id}`,
    );

    return response.data;
  },

  // Borrower accepts invitation
  async acceptInvitation(id: string) {
    const response = await api.post(`/lending/invitations/${id}/accept`);

    return response.data;
  },

  // Borrower declines invitation
  async declineInvitation(id: string) {
    const response = await api.post(`/lending/invitations/${id}/decline`);

    return response.data;
  },

  // Funder withdraws offer
  async withdrawOffer(id: string) {
    const response = await api.patch(`/lending/invitations/${id}/withdraw`);

    return response.data;
  },
};
