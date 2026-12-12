import { generateCsrfToken } from "../config/csrfConfig.js";
export const getCsrfToken = async (req, res) => {
    const csrfToken = generateCsrfToken(req, res);
    res.status(200).json({ csrfToken });
};
//# sourceMappingURL=getCsrfToken.js.map