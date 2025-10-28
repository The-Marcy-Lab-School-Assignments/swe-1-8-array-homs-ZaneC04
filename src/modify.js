const filterVipUsers = (users, vipUserIdsSet) => {
  return users.filter(user => vipUserIdsSet.has(user.id))
};

const multiplicativeAverage = (nums) => {
  return nums.reduce((total, num) => (total * num)) / nums.length
};

module.exports = {
  filterVipUsers,
  multiplicativeAverage,
};
