import Map "mo:core/Map";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";

actor {
  type Toy = {
    id : Nat;
    name : Text;
    category : Text;
    price : Nat;
    image : Text;
    description : Text;
  };

  let toyMap = Map.empty<Nat, Toy>();
  let categoriesMap = Map.empty<Text, [Toy]>();

  public shared ({ caller }) func addToy(id : Nat, name : Text, category : Text, price : Nat, image : Text, description : Text) : async () {
    let newToy : Toy = { id; name; category; price; image; description };

    // Add toy to toyMap
    toyMap.add(id, newToy);

    // Update toys under category in categoriesMap
    let toysInCategory = switch (categoriesMap.get(category)) {
      case (null) { [] };
      case (?toys) { toys };
    };
    categoriesMap.add(category, toysInCategory.concat([newToy]));
  };

  public query ({ caller }) func getAllToys() : async [Toy] {
    toyMap.values().toArray();
  };

  public query ({ caller }) func getToysByCategory(category : Text) : async [Toy] {
    switch (categoriesMap.get(category)) {
      case (null) { [] };
      case (?toys) { toys };
    };
  };

  public query ({ caller }) func getToyById(id : Nat) : async Toy {
    switch (toyMap.get(id)) {
      case (null) { Runtime.trap("Toy not found") };
      case (?toy) { toy };
    };
  };
};
