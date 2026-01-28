import userModel from "../../db/models/user.model.js";

export const signupservice = async (email, name, password, role) => {
  try {
    const user = userModel.build({ name, email, password, role });
    await user.save();
    return user;
  } catch (error) {
    if (error instanceof ValidationError) {
      throw new Error("valdation error", {
        cause: {
          status: 500,
          message: "validation error",
        },
      });
    }
    if (error instanceof UniqueConstraintError) {
      throw new Error("email already exist", {
        cause: {
          status: 400,
          message: "email alredy exist ",
        },
      });
    }
    throw new Error("error in signup", {
      cause: {
        status: 500,
        message: "error in signup",
      },
    });
  }
};
export const updateService = async (id, email, name, password, role) => {
  await userModel.upsert(
    { id, email, name, password, role },
    {
      validate: false,
    },
  );
};
export const getByEmailService = async (email) => {
  const User = await userModel.findOne({ where: { email } });

  if (User == null) {
    throw Error("user not found", {
      cause: {
        ststus: "404",
        message: "user not found ",
      },
    });
  } else {
    return User;
  }
};
export const getByPkService = async (id) => {
  const isUser = await userModel.findByPk(id);
  if (isUser == null) {
    throw Error("user not found", {
      cause: {
        ststus: "404",
        message: "user not found ",
      },
    });
  } else {
    return isUser;
  }
};
