// src/types/blockchain.ts
export interface BlockchainNode {
  id: string
  type: 'orderer' | 'peer' | 'ca'
  organization: string
  status: 'active' | 'inactive' | 'maintenance'
  lastHeartbeat: Date
  consensusRole?: 'leader' | 'follower'
}

export interface BlockchainTransaction {
  txId: string
  channelId: string
  chaincodeId: string
  timestamp: Date
  endorsements: string[]
  status: 'pending' | 'committed' | 'failed'
  patientId?: string
  actionType: 'read' | 'write' | 'update' | 'delete'
}

export interface HyperledgerChannel {
  id: string
  name: string
  organizations: string[]
  memberCount: number
  transactionCount: number
  lastActivity: Date
  privacyLevel: 'public' | 'private' | 'consortium'
}

export interface BlockchainMetrics {
  totalTransactions: number
  transactionsPerSecond: number
  averageLatency: number
  nodeUptime: number
  channelCount: number
  activeUsers: number
}