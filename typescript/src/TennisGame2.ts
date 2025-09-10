import { TennisGame } from './TennisGame';

export class TennisGame2 implements TennisGame {
  P1point: number = 0;
  P2point: number = 0;

  private player1Name: string;
  private player2Name: string;

  private getScoreName(score: number): string {
    const scoreNames = ['Love', 'Fifteen', 'Thirty', 'Forty'];
    return scoreNames[score];
  }

  constructor(player1Name: string, player2Name: string) {
    this.player1Name = player1Name;
    this.player2Name = player2Name;
  }

  getScore(): string {

    if (this.P1point === this.P2point) {
      return this.P1point >= 3 ? 'Deuce' : `${this.getScoreName(this.P1point)}-All`;
    }


    if (this.P1point >= 4 || this.P2point >= 4) {
      const scoreDifference = this.P1point - this.P2point;
      const leadPlayer = scoreDifference > 0 ? this.player1Name : this.player2Name;

      if (Math.abs(scoreDifference) === 1) {
        return `Advantage ${leadPlayer}`;
      } else {
        return `Win for ${leadPlayer}`;
      }
    }


    const player1Score = this.getScoreName(this.P1point);
    const player2Score = this.getScoreName(this.P2point);
    return `${player1Score}-${player2Score}`;
  }

  SetP1Score(score: number): void {
    for (let i = 0; i < score; i++) {
      this.P1Score();
    }
  }

  SetP2Score(score: number): void {
    for (let i = 0; i < score; i++) {
      this.P2Score();
    }
  }

  P1Score(): void {
    this.P1point++;
  }

  P2Score(): void {
    this.P2point++;
  }

  wonPoint(player: string): void {
    if (player === 'player1')
      this.P1Score();
    else
      this.P2Score();
  }
}
