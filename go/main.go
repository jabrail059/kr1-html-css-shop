package main

import "fmt"

type Product struct {
	Name      string
	Price     float64
	Discount  float64
	Available bool
}

func calculateDiscount(price, percent float64) float64 {
	return price * percent / 100
}

func finalPrice(p Product) float64 {
	return p.Price - calculateDiscount(p.Price, p.Discount)
}

func totalPrice(p Product, quantity int) float64 {
	return finalPrice(p) * float64(quantity)
}

func canOrder(p Product, quantity int) bool {
	return p.Available && quantity > 0 && p.Price > 0
}

func productStatus(p Product) string {
	if p.Available {
		return "В наличии"
	}
	return "Нет в наличии"
}

func main() {
	lamp := Product{"Лампа", 2490, 0, true}
	organizer := Product{"Органайзер", 1290, 300.0 / 1290 * 100, true}
	headphones := Product{"Наушники", 3990, 0, false}

	fmt.Printf("%s: скидка %.2f руб., итог %.2f руб.\n", organizer.Name, calculateDiscount(organizer.Price, organizer.Discount), finalPrice(organizer))
	fmt.Printf("Два органайзера и лампа: %.2f руб.\n", totalPrice(organizer, 2)+totalPrice(lamp, 1))
	fmt.Println(headphones.Name+":", productStatus(headphones))
	fmt.Println("Можно заказать лампу:", canOrder(lamp, 1))
	fmt.Println("Можно заказать наушники:", canOrder(headphones, 1))
	fmt.Println("Есть скидка или товар недоступен:", organizer.Discount > 0 || !headphones.Available)
}
