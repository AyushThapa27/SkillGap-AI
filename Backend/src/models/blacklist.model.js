const mongoose = require("mongoose");

const blacklistTokenSchema = mongoose.Schema(
  {
    token: {
      type: String,
      required: [true, "Token is required to be added in black list"],
    },
  },
  { timestamps: true },
);

const TokenBlackList = mongoose.model("TokenBlackList", blacklistTokenSchema);

module.exports = TokenBlackList;
