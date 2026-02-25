import datetime

class RiskScorer:
    def __init__(self, user_profile):
        self.user_profile = user_profile
        self.avg_monthly_income = 500000  # Default estimate for demo
        
    def calculate_p2p_velocity(self, transactions):
        """
        Analyzes P2P transfers in the last 24 hours, specifically looking for night-time clusters.
        """
        now = datetime.datetime.now()
        night_transfers = 0
        total_amount = 0
        
        for tx in transactions:
            if tx.get('type') == 'P2P':
                # Simplified time check for demo purposes
                hour = int(tx['time'].split(':')[0])
                if 0 <= hour <= 5:  # 12 AM to 5 AM
                    night_transfers += 1
                    total_amount += tx['amount']
        
        # Risk factors: Serial transfers (>3) and significant amount
        velocity_score = min(night_transfers * 25, 100)
        return velocity_score

    def calculate_financial_erosion(self, current_balance, recent_outflow):
        """
        Determines if the user's spending is disproportionate to their profile.
        """
        erosion_ratio = (recent_outflow / self.avg_monthly_income) * 100
        return min(erosion_ratio * 2, 100)

    def analyze_sentiment(self, search_history, language_pref):
        """
        Scan search history for risk triggers in specific languages.
        """
        triggers = {
            'RU': ['ставки', 'отыграться', 'слоты', 'микрозайм', 'долги'],
            'KZ': ['бәс тігу', 'ұтысты қайтару', 'ойын автоматтары', 'микронесие'],
            'EN': ['betting', 'chase loss', 'casino bonus', 'payday loan'],
            'TR': ['bahis', 'kayıp telafisi', 'slot makineleri', 'hızlı kredi']
        }
        
        risk_keywords = triggers.get(language_pref, triggers['EN'])
        hits = 0
        for query in search_history:
            for word in risk_keywords:
                if word.lower() in query.lower():
                    hits += 1
        
        return min(hits * 30, 100)

    def get_total_risk_score(self, data):
        v_score = self.calculate_p2p_velocity(data.get('recent_transactions', []))
        e_score = self.calculate_financial_erosion(1000, sum(t['amount'] for t in data.get('recent_transactions', [])))
        s_score = self.analyze_sentiment(data.get('search_history', []), data.get('language_pref', 'EN'))
        
        # Weighted average
        total = (v_score * 0.4) + (e_score * 0.3) + (s_score * 0.3)
        return round(total, 2)

# Demo Usage
if __name__ == "__main__":
    demo_data = {
      "user_id": "8805",
      "language_pref": "TR",
      "recent_transactions": [
        {"amount": 500, "mcc": "7995", "time": "02:15", "type": "outbound"},
        {"amount": 2000, "description": "Transfer to A.Bakyt", "time": "02:25", "type": "P2P"},
        {"amount": 3000, "description": "Transfer to X.Y", "time": "02:45", "type": "P2P"},
        {"amount": 1500, "description": "Transfer to Z", "time": "03:10", "type": "P2P"}
      ],
      "search_history": ["how to recover money from betting"]
    }
    
    scorer = RiskScorer({"id": "8805"})
    print(f"Risk Analysis for User 8805:")
    print(f"Total Risk Score: {scorer.get_total_risk_score(demo_data)}%")
