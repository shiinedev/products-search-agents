type Product = {
    title: string
    link: string
    source: string
    price: string
    imageUrl: string
    rating: number
    ratingCount: number
  }
  
  type Group = {
    groupId: string
    items: Product[]
  }
  
  /**
   * Parse price string to number (e.g., "$129.99" -> 129.99)
   */
  function parsePrice(priceString: string): number {
    return Number.parseFloat(priceString.replace(/[^0-9.]/g, ""))
  }
  
  /**
   * Sort products by minimum price (ascending)
   */
  export function sortProductsByPrice(products: Product[]): Product[] {
    return [...products].sort((a, b) => parsePrice(a.price) - parsePrice(b.price))
  }
  
  /**
   * Sort groups by minimum price of their items (ascending)
   */
  export function sortGroupsByMinPrice(groups: Group[]): Group[] {
    return [...groups].sort((a, b) => {
      const minPriceA = Math.min(...a.items.map((item) => parsePrice(item.price)))
      const minPriceB = Math.min(...b.items.map((item) => parsePrice(item.price)))
      return minPriceA - minPriceB
    })
  }
  