import type { LayoutFrameworkBlock } from '$stylist/layout/type/object/framework-block';
import type { AudienceCustomerJourneyStage } from '$stylist/audience/type/object/customer-journey-stage';
import type { TokenAudienceCustomerJourneyRow } from '$stylist/audience/type/alias/customer-journey-row';

/**
 * MatrixLayout blocks of Customer journey map, row by row across the stages: every block is titled
 * by its row; the emotions row shows the stage mood (`+2` … `−2`) toned positive above zero and
 * negative below, the pains row is negative and the opportunities row accented.
 */
export function createAudienceCustomerJourneyBlocks(
	stages: readonly AudienceCustomerJourneyStage[],
	rows: readonly TokenAudienceCustomerJourneyRow[],
	t: (key: TokenAudienceCustomerJourneyRow) => string
): LayoutFrameworkBlock[] {
	return rows.flatMap((row) =>
		stages.map((stage) => {
			const block: LayoutFrameworkBlock = {
				id: `${row}:${stage.id}`,
				title: t(row),
				items: stage[row] ?? []
			};
			if (row === 'pains') block.tone = 'negative';
			if (row === 'opportunities') block.tone = 'accent';
			if (row === 'emotions' && stage.mood !== undefined) {
				block.value = stage.mood > 0 ? `+${stage.mood}` : stage.mood < 0 ? `−${-stage.mood}` : '0';
				block.tone = stage.mood > 0 ? 'positive' : stage.mood < 0 ? 'negative' : 'neutral';
			}
			return block;
		})
	);
}
