export const ensureGuestId = (req, res, next) => {
    if (!req.session.user && !req.session.guestId) {
        req.session.guestId = req.session.id;
    }
    next();
};
//# sourceMappingURL=ensureGuestId.js.map