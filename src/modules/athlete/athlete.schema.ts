import { t } from "elysia";

export const CreateAthleteSchema = t.Object({
  name: t.String({ minLength: 1 }),
  number: t.Number(),
  branchId: t.String(),
});

export const UpdateAthleteSchema = t.Partial(CreateAthleteSchema);

export const AthleteResponseSchema = t.Object({
  id: t.String(),
  name: t.String(),
  number: t.Number(),
  branchId: t.String(),
  createdAt: t.String({ format: "date-time" }),
});
