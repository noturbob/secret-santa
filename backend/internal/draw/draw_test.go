package draw

import "testing"

func TestCycle(t *testing.T) {
	ids := []int{1, 2, 3, 4, 5, 6}
	for k := 0; k < 2000; k++ {
		pairs, err := Cycle(ids)
		if err != nil {
			t.Fatal(err)
		}
		if len(pairs) != len(ids) {
			t.Fatalf("expected %d pairs, got %d", len(ids), len(pairs))
		}
		seen := map[int]bool{}
		for giver, receiver := range pairs {
			if giver == receiver {
				t.Fatalf("%d drew themselves", giver)
			}
			if seen[receiver] {
				t.Fatalf("%d received twice", receiver)
			}
			seen[receiver] = true
		}
	}
}

func TestCycleTooFew(t *testing.T) {
	if _, err := Cycle([]int{1}); err == nil {
		t.Fatal("expected error for a single participant")
	}
}