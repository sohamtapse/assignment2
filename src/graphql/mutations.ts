import { gql } from "@apollo/client";

export const CREATE_USER = gql`
  mutation CreateUser($data: UserDbInput!) {
    createUserDb(data: $data) {
      documentId
    }
  }
`;

export const UPDATE_USER = gql`
  mutation UpdateUser($documentId: ID!, $data: UserDbInput!) {
    updateUserDb(documentId: $documentId, data: $data) {
      documentId
    }
  }
`;

export const DELETE_USER = gql`
  mutation DeleteUser($documentId: ID!) {
    deleteUserDb(documentId: $documentId)
  }
`;
