import { makeAutoObservable } from 'mobx'

export class UiStore {
  isLoading = false
  private activeRequests = 0

  constructor() {
    makeAutoObservable(this)
  }

  setLoading(loading: boolean) {
    if (loading) {
      this.activeRequests++
      this.isLoading = true
    } else {
      this.activeRequests = Math.max(0, this.activeRequests - 1)
      this.isLoading = this.activeRequests > 0
    }
  }

  resetLoading() {
    this.activeRequests = 0
    this.isLoading = false
  }
}
