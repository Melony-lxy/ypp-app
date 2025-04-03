export const getReasonMapBuyer = (marginAmount, violationRecord) => {
  const _map = {
    11: {
      text: '与描述不符',
      marginTitle: '保证金补偿',
      marginAmount: `¥${marginAmount}`,
      msg1: violationRecord == 1 ? '' : '若此原因属实，您将获得保证金补偿',
      msg2: violationRecord ? '由于卖家超时发货违约，此保证金已转账到您的账户' : '售后完成后此保证金将转账到您的账户'
    },
    12: {
      text: '物品损坏',
      marginTitle: '保证金',
      marginAmount: `¥${marginAmount}`,
      msg1: '将各自退回双方保证金',
      msg2: ''
      //msg2: violationRecord ? '由于卖家超时发货违约，此保证金已转账到您的账户' : '售后完成后此保证金将转账到您的账户' 
    },
    13: {
      text: '不想要了',
      marginTitle: '扣除保证金',
      marginAmount: `-¥${marginAmount}`,
      msg1: '由于您是违约方，将扣除您的保证金',
      msg2: ''
    },
    14: {
      text: '与商家协商一致',
      marginTitle: '保证金',
      marginAmount: `¥${marginAmount}`,
      msg1: '将各自退回双方保证金',
      msg2: ''
    },
    21: {
      text: '未发货',
      marginTitle: violationRecord ? '保证金补偿' : '扣除保证金',
      marginAmount: violationRecord ? `¥${marginAmount}` : `-¥${marginAmount}`,
      msg1: (violationRecord === 0) ? '由于卖家发货时间还在有效期内，将扣除您的保证金' : '由于卖家超时未发货，您将获得保证金补偿',
      msg2: violationRecord ? '由于卖家违约，此保证金已转账到您的账户' : ''
    },
    22: {
      text: '未收到货',
      msg1: '',
      msg2: ''
    },
    23: {
      text: '与商家协商一致',
      msg1: '将各自退回双方保证金',
      msg2: '',
      marginTitle: '保证金',
      marginAmount: `¥${marginAmount}`
    }
  }

  return _map
}

export const getReasonMapSeller = (marginAmount, violationRecord) => {
  const _map = {
    11: {
      text: '与描述不符',
      marginTitle: '保证金扣除',
      marginAmount: `-¥${marginAmount}`,
      msg1: '若此原因属实，您将扣除保证金补偿',
      msg2: violationRecord ? '由于卖家超时发货违约，此保证金已转账到买家的账户' : '售后完成后此保证金将转账到买家的账户'
    },
    12: {
      text: '物品损坏',
      marginTitle: '保证金',
      marginAmount: `¥${marginAmount}`,
      // msg1: violationRecord == 1 ? '' : '将各自退回双方保证金',
      msg1: '将各自退回双方保证金',
      msg2: ''
      // msg2: violationRecord ? '由于卖家超时发货违约，此保证金已转账到买家的账户' : '售后完成后此保证金将转账到买家的账户' 
    },
    13: {
      text: '不想要了',
      marginTitle: '保证金补偿',
      marginAmount: `¥${marginAmount}`,
      msg1: '由于买家是违约方，您将收到保证金补偿',
      msg2: ''
    },
    14: {
      text: '与商家协商一致',
      marginTitle: '保证金',
      marginAmount: `¥${marginAmount}`,
      msg1: '将各自退回双方保证金',
      msg2: ''
    },
    21: {
      text: '未发货',
      marginTitle: violationRecord ? '扣除保证金' : '保证金补偿',
      marginAmount: violationRecord ? `-¥${marginAmount}` : `¥${marginAmount}`,
      msg1: (violationRecord === 0) ? '由于您发货时间还在有效期内，将扣除买家的保证金' : '由于您超时未发货，买家将获得保证金补偿',
      msg2: violationRecord ? '由于您违约，此保证金已转账到买家的账户' : ''
    },
    22: {
      text: '未收到货',
      msg1: '',
      msg2: ''
    },
    23: {
      text: '与商家协商一致',
      marginAmount: marginAmount,
      msg1: '将各自退回双方保证金',
      msg2: '',
      marginTitle: '保证金',
      marginAmount: `¥${marginAmount}`
    }
  }

  return _map
}