import{j as o}from"./iframe-Ck8A6HX2.js";import{C as p}from"./RadioGroup-BLcfbpNJ.js";import{B as m}from"./index-BxPUIkPp.js";import{P as l}from"./index-DW3tuZlg.js";import{T as n}from"./index-Ym31ZQmT.js";import{c as e,d as i}from"./index-viLoH8yL.js";import{G as d}from"./index-BY38L2xC.js";import{R as u,a as c}from"./Types-KT_38BI3.js";import{u as b,F as f}from"./index.esm-CbBSJaAq.js";import"./preload-helper-PPVm8Dsz.js";import"./FormControl-bcCqJkjU.js";import"./utils-DoM3o7-Q.js";import"./useFormControl-kjqOP8Uq.js";import"./generateUtilityClass-BtcU_pBl.js";import"./generateUtilityClasses-DDbjFgb8.js";import"./isMuiElement-Bry5Ykw5.js";import"./styled-DhfmUvp6.js";import"./IconButton-5J08Mj8n.js";import"./memoTheme-BWeR59qY.js";import"./createSimplePaletteValueFilter-bm0fmN_7.js";import"./ButtonBase-DTT-tqm8.js";import"./useTimeout-CTUA0El3.js";import"./TransitionGroupContext-Bdb3tNhS.js";import"./useForkRef-aEE3WoD_.js";import"./useEventCallback-BVhMiPD1.js";import"./isFocusVisible-B8k4qzLc.js";import"./CircularProgress-D4quAWhU.js";import"./Tooltip-CA3rWo6c.js";import"./useTheme-B_L7pxW8.js";import"./useSlot-Y8JeHAnr.js";import"./mergeSlotProps-DJg9jxAN.js";import"./useControlled-BqgD9Bkf.js";import"./getReactElementRef-BqhwdeVp.js";import"./Portal-CYaS5XGM.js";import"./utils-DmAOCkep.js";import"./ownerDocument-DW-IO8s5.js";import"./useSlotProps-DnnyyIE9.js";import"./Button-CaTIQj5d.js";import"./Paper-oqRYs48d.js";import"./Typography-BzHr2_c_.js";import"./index-MVgG_W0q.js";import"./index-CS72TZ3_.js";import"./faCircleArrowRight-B9UHrVR2.js";import"./faUser-BPZKYm75.js";import"./SvgIcon-Di9kDAUc.js";import"./faCheck-1iOl5y2I.js";import"./FormLabel-DapuE_e6.js";import"./formControlState-Dq1zat_P.js";import"./Select-XHlx008q.js";import"./SelectFocusSourceContext-DKUIWk9w.js";import"./Popover-CUwGVoxl.js";import"./getActiveElement-CvEHRBc8.js";import"./mergeSlotProps-BV3wBvIY.js";import"./debounce-Be36O1Ab.js";import"./Modal-DMK21mOa.js";import"./createChainedFunction-BO_9K8Jh.js";import"./contains-DSD8CO72.js";import"./Backdrop-COHlsbEm.js";import"./Fade-DMuQn-N0.js";import"./List-o3uPzDQi.js";import"./createSvgIcon-CUYFey3A.js";import"./OutlinedInput-6_XMQhFj.js";import"./FormHelperText-hm8rFvCa.js";import"./FormControlLabel--HuUm63J.js";import"./Switch-DeU4Rd5Z.js";import"./SwitchBase-DkLmuJE_.js";import"./Radio-DViAYTyu.js";import"./RadioGroup-D1IXINvf.js";import"./FormGroup-2n2zXivQ.js";import"./Stack-DnOMQL-S.js";import"./styled-BXO3mcO8.js";import"./Box-C_ehpzQw.js";import"./Divider-ZTdTwltZ.js";import"./dividerClasses-qU9lkgJy.js";import"./Grid-B9LmbPyx.js";import"./Container-DpdKrPQ_.js";const zo={title:"Form Components/Controlled Form/ControlledRadioGroup",component:p,tags:["autodocs"],argTypes:{...c,...u,required:{table:{category:"Input Props"}}},parameters:{controls:{exclude:["max","maxLength","min","minLength","pattern","validate"]}}},t={render:a=>{const r=b();return o.jsx(f,{...r,children:o.jsxs("form",{onSubmit:r.handleSubmit(s=>s),children:[o.jsxs(p,{...a,children:[o.jsx(e,{control:o.jsx(i,{}),label:"N/A",value:"N/A"}),o.jsx(e,{control:o.jsx(i,{}),label:"Yes",value:"Yes"}),o.jsx(e,{control:o.jsx(i,{}),label:"No",value:"No"})]}),o.jsxs(d,{container:!0,direction:"row",justifyContent:"space-between",marginTop:1,children:[o.jsx(m,{disabled:!r?.formState?.isSubmitSuccessful,children:"Reset",color:"secondary",onClick:()=>r.reset()}),o.jsx(m,{type:"submit",disabled:r?.formState?.isSubmitSuccessful,children:"Submit"})]}),r?.formState?.isSubmitSuccessful?o.jsxs(l,{sx:{padding:"1.5rem",marginTop:"1.5rem"},children:[o.jsx(n,{variant:"h2",children:"Submitted Values"}),o.jsx("pre",{"data-testid":"result",children:JSON.stringify(r.getValues(),null,2)})]}):null]})})},args:{name:"controlledRadioGroup",label:"Radio Group"}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: (args: ControlledRadioGroupProps) => {
    const methods = useForm();
    return <FormProvider {...methods}>
        <form onSubmit={methods.handleSubmit(data => data)}>
          <ControlledRadioGroup {...args}>
            <FormControlLabel control={<Radio />} label="N/A" value="N/A" />
            <FormControlLabel control={<Radio />} label="Yes" value="Yes" />
            <FormControlLabel control={<Radio />} label="No" value="No" />
          </ControlledRadioGroup>
          <Grid container direction="row" justifyContent="space-between" marginTop={1}>
            <Button disabled={!methods?.formState?.isSubmitSuccessful} children="Reset" color="secondary" onClick={() => methods.reset()} />
            <Button type="submit" disabled={methods?.formState?.isSubmitSuccessful} children="Submit" />
          </Grid>
          {methods?.formState?.isSubmitSuccessful ? <Paper sx={{
          padding: '1.5rem',
          marginTop: '1.5rem'
        }}>
              <Typography variant="h2">Submitted Values</Typography>
              <pre data-testid="result">{JSON.stringify(methods.getValues(), null, 2)}</pre>
            </Paper> : null}
        </form>
      </FormProvider>;
  },
  args: {
    name: 'controlledRadioGroup',
    label: 'Radio Group'
  }
}`,...t.parameters?.docs?.source}}};const Eo=["_ControlledRadioGroup"];export{t as _ControlledRadioGroup,Eo as __namedExportsOrder,zo as default};
