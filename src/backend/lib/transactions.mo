import List "mo:core/List";
import Array "mo:core/Array";
import Principal "mo:core/Principal";
import Common "../types/common";
import Types "../types/transactions";

module {
  // Extract (month, year) from a nanosecond Unix timestamp using Gregorian calendar arithmetic.
  func timestampToMonthYear(ts : Int) : (Nat, Nat) {
    let secs : Int = ts / 1_000_000_000;
    let days : Int = secs / 86400;
    let z : Int = days + 719468;
    let era : Int = (if (z >= 0) z else z - 146096) / 146097;
    let doe : Int = z - era * 146097;
    let yoe : Int = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365;
    let y : Int = yoe + era * 400;
    let doy : Int = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp : Int = (5 * doy + 2) / 153;
    let month : Int = mp + (if (mp < 10) 3 else -9);
    let year : Int = y + (if (month <= 2) 1 else 0);
    (month.toNat(), year.toNat());
  };

  public func addTransaction(
    transactions : List.List<Types.Transaction>,
    nextIdBox : List.List<Nat>,
    userId : Common.UserId,
    input : Types.TransactionInput,
  ) : Types.Transaction {
    let id = nextIdBox.at(0);
    nextIdBox.put(0, id + 1);
    let tx : Types.Transaction = {
      id;
      userId;
      amount = input.amount;
      category = input.category;
      date = input.date;
      description = input.description;
    };
    transactions.add(tx);
    tx;
  };

  public func getTransactionsByMonth(
    transactions : List.List<Types.Transaction>,
    userId : Common.UserId,
    month : Nat,
    year : Nat,
  ) : [Types.Transaction] {
    transactions.filter(func(tx) {
      let (txMonth, txYear) = timestampToMonthYear(tx.date);
      Principal.equal(tx.userId, userId) and txMonth == month and txYear == year;
    }).toArray();
  };

  public func deleteTransaction(
    transactions : List.List<Types.Transaction>,
    userId : Common.UserId,
    id : Common.TransactionId,
  ) : Bool {
    let before = transactions.size();
    let filtered = transactions.filter(func(tx) {
      not (tx.id == id and Principal.equal(tx.userId, userId));
    });
    let removed = before != filtered.size();
    if (removed) {
      transactions.clear();
      transactions.append(filtered);
    };
    removed;
  };

  public func getMonthlySummary(
    transactions : List.List<Types.Transaction>,
    userId : Common.UserId,
    month : Nat,
    year : Nat,
  ) : Types.MonthlySummary {
    let monthTxs = transactions.filter(func(tx) {
      let (txMonth, txYear) = timestampToMonthYear(tx.date);
      Principal.equal(tx.userId, userId) and txMonth == month and txYear == year;
    });

    let totalSpending = monthTxs.foldLeft(
      0.0,
      func(acc, tx) { acc + tx.amount },
    );

    let categories : [Types.Category] = [
      #Food, #Transport, #Entertainment, #Utilities,
      #Shopping, #Healthcare, #Education, #Other,
    ];

    let byCategory = categories.map(
      func(cat) {
        let catTotal = monthTxs.foldLeft(
          0.0,
          func(acc, tx) {
            if (tx.category == cat) acc + tx.amount else acc;
          },
        );
        { category = cat; total = catTotal };
      },
    );

    { totalSpending; byCategory };
  };
};
