import Common "common";

module {
  public type Category = {
    #Food;
    #Transport;
    #Entertainment;
    #Utilities;
    #Shopping;
    #Healthcare;
    #Education;
    #Other;
  };

  public type Transaction = {
    id : Common.TransactionId;
    userId : Common.UserId;
    amount : Float;
    category : Category;
    date : Common.Timestamp;
    description : ?Text;
  };

  public type TransactionInput = {
    amount : Float;
    category : Category;
    date : Common.Timestamp;
    description : ?Text;
  };

  public type CategorySummary = {
    category : Category;
    total : Float;
  };

  public type MonthlySummary = {
    totalSpending : Float;
    byCategory : [CategorySummary];
  };
};
